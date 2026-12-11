// Vercel Serverless Function: /api/tryout.js
// Anti-Repeat Ranked Question Generator & Server-Side Grader (Anti-Cheat)

const crypto = require('crypto');

function getSigningSecret() {
  if (process.env.TRYOUT_SECRET) return process.env.TRYOUT_SECRET;
  const apiKey = process.env.GEMINI_API_KEY || 'local-dev-fallback-secret';
  return crypto.createHash('sha256').update(`tryout-signing:${apiKey}`).digest('hex');
}

function hashQuestion(questionText) {
  const normalized = String(questionText || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  return crypto.createHash('sha256').update(normalized).digest('hex').slice(0, 16);
}

function signToken(payloadObj) {
  const data = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto.createHmac('sha256', getSigningSecret()).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', getSigningSecret()).update(data).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

function calculateRankTier(score) {
  if (score >= 900) return 'Diamond';
  if (score >= 750) return 'Platinum';
  if (score >= 550) return 'Gold';
  if (score >= 300) return 'Silver';
  return 'Bronze';
}

async function generateQuestionsFromGemini(seenHashes = [], seed = '') {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }

  const prompt = `Generate exactly 10 unique, challenging English & IELTS multiple-choice questions for Indonesian learners.
Random Seed: ${seed}
Avoid repeating common cliché questions; vary topics across:
- Irregular Verbs (V1-V2-V3) & Tenses (3 questions)
- IELTS Academic Vocabulary & Collocations (3 questions)
- Grammar Error Spotting & Sentence Structure (2 questions)
- Short Reading Comprehension / True-False-Not Given style (2 questions)

Seen question hashes count to avoid: ${seenHashes.length}. Make every question fresh and distinct.

Return ONLY valid JSON with this exact structure (no markdown):
{
  "questions": [
    {
      "category": "V1-V2-V3 | Grammar | IELTS Vocab | Reading",
      "question": "Clear question text in English",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correct_index": 0,
      "explanation_id": "Penjelasan singkat dalam Bahasa Indonesia mengapa jawaban ini benar.",
      "explanation_en": "Brief explanation in English why this answer is correct."
    }
  ]
}`;

  const models = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];
  let lastErr = null;

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.95,
          maxOutputTokens: 3000,
          responseMimeType: 'application/json'
        }
      })
    });

    if (response.status === 503 || response.status === 429) {
      lastErr = new Error(`GEMINI_HTTP_${response.status}`);
      await new Promise((r) => setTimeout(r, 450));
      continue;
    }

    if (!response.ok) {
      const errText = await response.text();
      lastErr = new Error(`GEMINI_HTTP_${response.status}: ${errText.slice(0, 300)}`);
      if (response.status === 404) continue;
      throw lastErr;
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      lastErr = new Error('EMPTY_GEMINI_RESPONSE');
      continue;
    }

    const cleaned = rawText.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
      lastErr = new Error('INVALID_QUESTIONS_FORMAT');
      continue;
    }
    return parsed.questions.slice(0, 10);
  }

  throw lastErr || new Error('ALL_MODELS_FAILED');
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const action = body.action;

    if (action === 'start') {
      const seenHashes = Array.isArray(body.seen_question_hashes) ? body.seen_question_hashes.slice(-100) : [];
      const seed = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;

      const rawQuestions = await generateQuestionsFromGemini(seenHashes, seed);

      // Filter out any accidental duplicates against seenHashes
      const seenSet = new Set(seenHashes);
      const uniqueQuestions = [];
      for (const q of rawQuestions) {
        const qHash = hashQuestion(q.question);
        if (!seenSet.has(qHash)) {
          seenSet.add(qHash);
          uniqueQuestions.push({ ...q, hash: qHash });
        }
      }

      // If filtering left fewer than 10, include remaining from rawQuestions to ensure full 10
      for (const q of rawQuestions) {
        if (uniqueQuestions.length >= 10) break;
        const qHash = hashQuestion(q.question);
        if (!uniqueQuestions.some((uq) => uq.hash === qHash)) {
          uniqueQuestions.push({ ...q, hash: qHash });
        }
      }

      // Strip answers & explanations before sending to browser (Anti-Cheat)
      const clientQuestions = uniqueQuestions.map((q, idx) => ({
        index: idx,
        category: q.category || 'English',
        question: q.question,
        options: Array.isArray(q.options) ? q.options.slice(0, 4) : [],
        hash: q.hash
      }));

      // Sign answer key on server
      const tokenPayload = {
        issuedAt: Date.now(),
        hashes: uniqueQuestions.map((q) => q.hash),
        answerKey: uniqueQuestions.map((q) => Number(q.correct_index) || 0),
        explanations: uniqueQuestions.map((q) => ({
          id: q.explanation_id || '',
          en: q.explanation_en || ''
        }))
      };

      const sessionToken = signToken(tokenPayload);
      return res.status(200).json({
        session_token: sessionToken,
        questions: clientQuestions,
        time_limit_seconds: 300
      });
    }

    if (action === 'submit') {
      const tokenData = verifyToken(body.session_token);
      if (!tokenData) {
        return res.status(400).json({ error: 'Invalid or tampered tryout session token.' });
      }

      // Check token expiry (35 minutes max)
      if (Date.now() - tokenData.issuedAt > 35 * 60 * 1000) {
        return res.status(400).json({ error: 'Tryout session expired. Please start a new test.' });
      }

      const userAnswers = Array.isArray(body.answers) ? body.answers : [];
      const serverElapsed = Math.max(1, Math.round((Date.now() - tokenData.issuedAt) / 1000));
      const total = tokenData.answerKey.length;
      let correctCount = 0;

      const results = tokenData.answerKey.map((correctIdx, idx) => {
        const userAns = typeof userAnswers[idx] === 'number' ? userAnswers[idx] : -1;
        const isCorrect = userAns === correctIdx;
        if (isCorrect) correctCount += 1;
        return {
          index: idx,
          user_answer: userAns,
          correct_answer: correctIdx,
          is_correct: isCorrect,
          explanation_id: tokenData.explanations[idx]?.id || '',
          explanation_en: tokenData.explanations[idx]?.en || ''
        };
      });

      // Calculate Rank Points (RP): accuracy (up to 900) + speed bonus (up to 150)
      const accuracyPoints = Math.round((correctCount / total) * 900);
      const speedBonus = correctCount >= 5 && serverElapsed < 240
        ? Math.round(((240 - serverElapsed) / 240) * 150)
        : 0;
      const totalScore = Math.min(1050, accuracyPoints + speedBonus);
      const rankTier = calculateRankTier(totalScore);

      return res.status(200).json({
        score: totalScore,
        correct_count: correctCount,
        total,
        elapsed_seconds: serverElapsed,
        rank_tier: rankTier,
        results,
        new_hashes: tokenData.hashes
      });
    }

    return res.status(400).json({ error: 'Invalid action. Use "start" or "submit".' });
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      return res.status(500).json({
        error: 'Server configuration error: GEMINI_API_KEY is not set in environment variables.'
      });
    }
    console.error('Tryout API error:', err);
    return res.status(500).json({
      error: 'Failed to process tryout request. Please try again.'
    });
  }
};
