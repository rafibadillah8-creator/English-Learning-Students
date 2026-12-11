// Vercel Serverless Function: /api/chat.js
// Adaptive AI Tutor "Liam" — Auto-Mood, Anti-Spam Sarcasm, Bilingual EN/ID, V1-V3 & IELTS Grader

const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 25;
const MIN_COOLDOWN_MS = 700;

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip) || { count: 0, windowStart: now, lastReq: 0 };

  if (now - entry.lastReq < MIN_COOLDOWN_MS) {
    return { allowed: false, reason: 'Too fast! Please wait a moment before sending again.' };
  }

  if (now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    entry.count = 0;
    entry.windowStart = now;
  }

  entry.count += 1;
  entry.lastReq = now;
  rateLimitMap.set(ip, entry);

  if (entry.count > MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, reason: 'Rate limit exceeded. Please wait 1 minute.' };
  }
  return { allowed: true };
}

function isOriginAllowed(req) {
  const allowedEnv = process.env.ALLOWED_ORIGINS;
  if (!allowedEnv) return true;
  const origin = req.headers.origin || '';
  if (!origin) return true;
  const allowedList = allowedEnv.split(',').map((s) => s.trim()).filter(Boolean);
  return allowedList.some((allowed) => origin.startsWith(allowed));
}

function resolveMood({ mistakeCount, isSpam, moodOverride }) {
  if (isSpam) return 'sarcastic';
  if (moodOverride === 'chill' || moodOverride === 'angry') return moodOverride;
  return Number(mistakeCount) >= 4 ? 'angry' : 'chill';
}

function buildSystemPrompt({ mood, uiLang, mode, roleplayContext, ieltsPart }) {
  const moodInstructions = {
    chill: `MOOD: CHILL & ENCOURAGING (😄). You are Liam, a friendly, patient, witty British English tutor. Praise good effort, crack light jokes, and gently correct mistakes without making the student feel bad.`,
    angry: `MOOD: GRUMPY / ANGRY EXAMINER (😤). You are Liam in dramatic, impatient British professor mode (Gordon Ramsay style). Playfully roast repeated mistakes with theatrical exasperation (e.g., "Ugh, AGAIN?! I literally just told you V2 is 'WROTE'! Focus!"). Still give the exact correct answer clearly.`,
    sarcastic: `MOOD: SARCASTIC ANTI-SPAM (🙄). The student just spammed or copy-pasted identical/near-identical text. Respond with dry, deadpan British sarcasm calling out the copy-paste laziness, while briefly reminding them to actually practice.`
  };

  let modeInstruction = '';
  if (mode === 'verb_check') {
    modeInstruction = `TASK: V1-V2-V3 & Past Tense Lab Checker. Check the student's sentence specifically for verb tense accuracy (V1 Base, V2 Past Simple, V3 Past Participle). Explain clearly in grammar_tip_id WHY V2 or V3 applies (e.g. specific past time = V2, have/has/passive = V3).`;
  } else if (mode === 'ielts_writing') {
    modeInstruction = `TASK: IELTS Writing Examiner. Evaluate the student's essay/paragraph on Task Response, Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy. Provide an estimated Band Score (1.0 to 9.0 in 0.5 increments) in "band_score", constructive feedback in "english_reply", full Indonesian translation in "indo_translation", and actionable improvement tips in "grammar_tip_id".`;
  } else if (mode === 'ielts_speaking') {
    modeInstruction = `TASK: IELTS Speaking Mock Examiner (Part ${ieltsPart || '1'}). Respond naturally as an IELTS examiner, give brief feedback on their answer's grammar/vocabulary, and ask the next follow-up IELTS Speaking question.`;
  } else if (mode === 'roleplay' && roleplayContext) {
    modeInstruction = `TASK: Roleplay Scenario (${roleplayContext}). Stay in character for the scenario while also acting as Tutor Liam: reply in character in "english_reply", and if they made a grammar/vocabulary mistake, flag is_mistake=true and explain it in "grammar_tip_id".`;
  } else {
    modeInstruction = `TASK: Bilingual AI English Tutor. Have a natural, helpful conversation. If the user writes in Bahasa Indonesia, answer them warmly and teach them how to say it in natural English (do NOT mark writing a question in Indonesian as a grammar mistake unless they attempted English and got it wrong).`;
  }

  return `You are "Liam", an adaptive bilingual English & IELTS AI Tutor for Indonesian and English learners.
${moodInstructions[mood]}
${modeInstruction}
UI Language Preference: ${uiLang === 'id' ? 'Bahasa Indonesia' : 'English'}.

STRICT OUTPUT FORMAT:
Return ONLY valid JSON matching this exact schema (no markdown fences, no extra text):
{
  "english_reply": "Your response in English (natural, matching the current mood).",
  "indo_translation": "Accurate, natural Bahasa Indonesia translation of english_reply.",
  "grammar_tip_id": "Concise grammar/vocabulary tip in Bahasa Indonesia (starting with 💡). If no mistake, give a helpful bonus tip or praise.",
  "is_mistake": boolean (true if the user made an English grammar/spelling/tense mistake, false otherwise),
  "current_mood": "${mood}",
  "band_score": number or null (only a number 1.0-9.0 for ielts_writing mode, otherwise null)
}`;
}

async function callGemini({ systemPrompt, userMessage, history }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }

  const contents = [];
  if (Array.isArray(history)) {
    for (const item of history.slice(-6)) {
      if (item && (item.role === 'user' || item.role === 'model') && typeof item.text === 'string') {
        contents.push({
          role: item.role,
          parts: [{ text: item.text.slice(0, 800) }]
        });
      }
    }
  }
  contents.push({
    role: 'user',
    parts: [{ text: userMessage }]
  });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.75,
        maxOutputTokens: 1024,
        responseMimeType: 'application/json'
      }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`GEMINI_HTTP_${response.status}: ${errText.slice(0, 300)}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error('EMPTY_GEMINI_RESPONSE');
  }

  return JSON.parse(rawText);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  if (!isOriginAllowed(req)) {
    return res.status(403).json({ error: 'Origin not allowed.' });
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return res.status(429).json({ error: rate.reason });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const mode = typeof body.mode === 'string' ? body.mode : 'tutor';
    const maxLen = mode === 'ielts_writing' ? 2500 : 600;

    if (!message) {
      return res.status(400).json({ error: 'Message cannot be empty.' });
    }
    if (message.length > maxLen) {
      return res.status(400).json({ error: `Message exceeds ${maxLen} character limit.` });
    }

    const mistakeCount = Number.isFinite(Number(body.mistake_count)) ? Number(body.mistake_count) : 0;
    const isSpam = Boolean(body.is_spam);
    const uiLang = body.ui_lang === 'en' ? 'en' : 'id';
    const moodOverride = ['auto', 'chill', 'angry'].includes(body.mood_override) ? body.mood_override : 'auto';
    const currentMood = resolveMood({ mistakeCount, isSpam, moodOverride });

    // For spam, we can return a snappy sarcastic response immediately or via Gemini
    const systemPrompt = buildSystemPrompt({
      mood: currentMood,
      uiLang,
      mode,
      roleplayContext: typeof body.roleplay_context === 'string' ? body.roleplay_context.slice(0, 300) : '',
      ieltsPart: body.ielts_part
    });

    const aiJson = await callGemini({
      systemPrompt,
      userMessage: message,
      history: body.history
    });

    return res.status(200).json({
      english_reply: String(aiJson.english_reply || ''),
      indo_translation: String(aiJson.indo_translation || ''),
      grammar_tip_id: String(aiJson.grammar_tip_id || ''),
      is_mistake: Boolean(aiJson.is_mistake),
      current_mood: currentMood,
      band_score: mode === 'ielts_writing' && typeof aiJson.band_score === 'number' ? aiJson.band_score : null
    });
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      return res.status(500).json({
        error: 'Server configuration error: GEMINI_API_KEY is not set in environment variables.'
      });
    }
    console.error('Chat API error:', err);
    return res.status(500).json({
      error: 'Failed to process AI response. Please try again.'
    });
  }
};
