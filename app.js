// Bilingual AI English & IELTS Platform — Frontend Controller
// Zero-dependency Vanilla JS + Dual-Language Web Speech API + Firebase Firestore

// ---------------------------------------------------------------------------
// 1. FIREBASE WEB CONFIG
// ---------------------------------------------------------------------------
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCgpEnHj7QjoUJJIELdzwoNyDLUXvPuwgU",
  authDomain: "english-learning-student-a48f0.firebaseapp.com",
  projectId: "english-learning-student-a48f0",
  storageBucket: "english-learning-student-a48f0.firebasestorage.app",
  messagingSenderId: "87824250476",
  appId: "1:87824250476:web:56f219e155364e51c00a49"
};

let db = null;
let firebaseAuth = null;
if (
  typeof firebase !== "undefined" &&
  FIREBASE_CONFIG.apiKey &&
  FIREBASE_CONFIG.authDomain &&
  FIREBASE_CONFIG.projectId &&
  FIREBASE_CONFIG.appId
) {
  try {
    firebase.initializeApp(FIREBASE_CONFIG);
    db = firebase.firestore();
    firebaseAuth = firebase.auth();
  } catch (e) {
    console.warn("Firebase init skipped:", e);
  }
}

// ---------------------------------------------------------------------------
// 2. BILINGUAL UI DICTIONARY (ID / EN)
// ---------------------------------------------------------------------------
const I18N = {
  id: {
    subtitle: "English Learning Students",
    tabTutor: "AI Tutor",
    tabLessons: "Jalur Belajar",
    tabVerbs: "V1-V2-V3 Lab",
    tabIelts: "IELTS Prep Zone",
    tabTryout: "Ranked Tryout",
    exitRoleplay: "Keluar Roleplay",
    resetSession: "Reset Kesalahan",
    chatPlaceholder: "Ketik bahasa Inggris atau Indonesia di sini...",
    sendBtn: "Kirim",
    lessonsTitle: "Pelajaran & Simulasi Percakapan AI",
    lessonsDesc: "Ikuti jalur belajar bertahap, pilih jawaban A–D, pelajari frasa dari setiap pembahasan, dan buka chapter berikutnya.",
    verbsTitle: "Lab Kata Kerja V1 – V2 – V3 & Past Tense",
    verbsDesc: "Pahami kapan memakai Base (V1), Past Simple (V2), dan Past Participle (V3) serta uji kalimatmu langsung.",
    guideV1: "Dipakai untuk fakta umum, kebiasaan (Present Simple), atau setelah 'to' & modal (can, will, must). Contoh: I write every day.",
    guideV2: "Dipakai untuk kejadian yang SUDAH SELESAI di masa lampau dengan waktu jelas (yesterday, last week, in 2020). Contoh: I wrote a book yesterday.",
    guideV3: "Dipakai setelah have/has/had (Present/Past Perfect) dan kalimat pasif (is/was + V3). Contoh: She has written three essays.",
    verbCheckerTitle: "Cek Kalimat Past Tense dengan Liam",
    verbCheckPlaceholder: "Contoh: Yesterday I have go to Jakarta / She writed an email...",
    checkBtn: "Periksa",
    verbSearchPlaceholder: "Cari kata kerja (misal: write, pergi, makan)...",
    filterAll: "Semua",
    colType: "Tipe",
    colMeaning: "Arti (ID)",
    colExample: "Contoh",
    ieltsTitle: "Zona Persiapan IELTS",
    ieltsDesc: "Latih Speaking Simulator, Writing Grader (Band 1.0–9.0), dan Reading Mini-Drills.",
    selectPart: "Pilih Bagian:",
    newPromptBtn: "Pertanyaan Baru",
    speakingPlaceholder: "Ucapkan atau ketik jawabanmu dalam bahasa Inggris...",
    submitAnswer: "Kirim Jawaban",
    writingTaskLabel: "Prompt Esai Task 2:",
    writingPlaceholder: "Tulis esaimu di sini (minimal 50 kata untuk penilaian akurat)...",
    gradeEssayBtn: "Nilai Esai (Band 1.0–9.0)",
    nextPassageBtn: "Ganti Bacaan",
    checkReadingBtn: "Cek Jawaban Reading",
    tryoutTitle: "Ranked Tryout Anti-Repeat",
    tryoutDesc: "10 soal baru yang dibuat Gemini + Groq jika keduanya dikonfigurasi (jawaban dinilai aman di server). Kumpulkan RP untuk naik dari Bronze ke Diamond!",
    usernameLabel: "Nama Pemain:",
    startTryoutBtn: "Mulai Ranked Tryout (10 Soal)",
    submitTryoutBtn: "Kirim & Nilai di Server",
    leaderboardTitle: "Top 10 Global Leaderboard",
    leaderboardLocalMode: "Mode lokal · perlu login",
    leaderboardEmpty: "Belum ada skor. Masuk untuk menjadi yang pertama.",
    authTitle: "Masuk / Daftar",
    authSignIn: "Masuk",
    authRegister: "Daftar dengan email",
    authGoogle: "Lanjutkan dengan Google",
    authEmail: "Email",
    authPassword: "Kata sandi",
    authOrEmail: "atau gunakan email",
    authCreateAccount: "Belum punya akun? Daftar",
    authHaveAccount: "Sudah punya akun? Masuk",
    authSignOut: "Keluar",
    authFirebaseMissing: "Firebase belum dikonfigurasi. Isi konfigurasi Firebase Web di app.js, lalu aktifkan Google dan Email/Password di Firebase Console.",
    chatHistoryHeading: "Riwayat chat"
  },
  en: {
    subtitle: "English Learning Students",
    tabTutor: "AI Tutor",
    tabLessons: "Learning Path",
    tabVerbs: "V1-V2-V3 Lab",
    tabIelts: "IELTS Prep Zone",
    tabTryout: "Ranked Tryout",
    exitRoleplay: "Exit Roleplay",
    resetSession: "Reset Mistakes",
    chatPlaceholder: "Type in English or Indonesian here...",
    sendBtn: "Send",
    lessonsTitle: "Lessons & AI Voice Roleplay",
    lessonsDesc: "Follow a guided learning path, choose A–D responses, learn from each explanation, and unlock the next chapter.",
    verbsTitle: "V1 – V2 – V3 & Past Tense Lab",
    verbsDesc: "Learn when to use Base (V1), Past Simple (V2), and Past Participle (V3) and test your own sentences.",
    guideV1: "Used for general facts, habits (Present Simple), or after 'to' & modals (can, will, must). Example: I write every day.",
    guideV2: "Used for COMPLETED past actions with a specific past time (yesterday, last week, in 2020). Example: I wrote a book yesterday.",
    guideV3: "Used after have/has/had (Present/Past Perfect) and in passive voice (is/was + V3). Example: She has written three essays.",
    verbCheckerTitle: "Check Past Tense Sentence with Liam",
    verbCheckPlaceholder: "e.g. Yesterday I have go to Jakarta / She writed an email...",
    checkBtn: "Check",
    verbSearchPlaceholder: "Search verbs (e.g. write, pergi, makan)...",
    filterAll: "All",
    colType: "Type",
    colMeaning: "Meaning (ID)",
    colExample: "Example",
    ieltsTitle: "IELTS Prep Zone",
    ieltsDesc: "Practice the Speaking Simulator, Writing Grader (Band 1.0–9.0), and Reading Mini-Drills.",
    selectPart: "Select Part:",
    newPromptBtn: "New Question",
    speakingPlaceholder: "Speak or type your answer in English...",
    submitAnswer: "Submit Answer",
    writingTaskLabel: "Task 2 Essay Prompt:",
    writingPlaceholder: "Write your essay here (at least 50 words for accurate grading)...",
    gradeEssayBtn: "Grade Essay (Band 1.0–9.0)",
    nextPassageBtn: "Switch Passage",
    checkReadingBtn: "Check Reading Answers",
    tryoutTitle: "Anti-Repeat Ranked Tryout",
    tryoutDesc: "10 fresh questions generated by Gemini + Groq when both are configured (answers are graded securely on the server). Earn RP from Bronze to Diamond!",
    usernameLabel: "Player Name:",
    startTryoutBtn: "Start Ranked Tryout (10 Questions)",
    submitTryoutBtn: "Submit & Grade on Server",
    leaderboardTitle: "Top 10 Global Leaderboard",
    leaderboardLocalMode: "Local mode · sign-in required",
    leaderboardEmpty: "No scores yet. Sign in to be the first.",
    authTitle: "Sign in / Register",
    authSignIn: "Sign in",
    authRegister: "Register with email",
    authGoogle: "Continue with Google",
    authEmail: "Email",
    authPassword: "Password",
    authOrEmail: "or use email",
    authCreateAccount: "New here? Create an account",
    authHaveAccount: "Already have an account? Sign in",
    authSignOut: "Sign out",
    authFirebaseMissing: "Firebase isn't configured. Add the Firebase web config in app.js, then enable Google and Email/Password sign-in in Firebase Console.",
    chatHistoryHeading: "Chat history"
  }
};

let voiceProvidersReady = Promise.resolve();

// ---------------------------------------------------------------------------
// 3. GLOBAL STATE
// ---------------------------------------------------------------------------
const state = {
  ui_language: "id",
  mistake_count: 0,
  active_mood: "chill",  // chill | angry | sarcastic
  ai_provider: "auto",
  provider_catalog: [],
  available_providers: [],
  voice_provider: "auto",
  voice_provider_catalog: [],
  available_voice_providers: [],
  auth_user: null,
  auth_mode: "login",
  pending_leaderboard_score: null,
  recent_messages: [],
  chat_request_in_progress: false,
  chat_retry_message: null,
  chat_history: [],
  chat_sessions: [],
  current_chat_session: null,
  active_chat_session_id: null,
  chat_sessions_unsubscribe: null,
  chat_sessions_watch_generation: 0,
  chat_open_generation: 0,
  learning_scenarios: [],
  learning_progress: {},
  learning_progress_source: "local",
  learning_progress_load_generation: 0,
  mission_review_in_progress: false,
  mission_quiz_loading: false,
  auto_speak: true,
  roleplay: null, // { id, title, mission, role, transcript, quiz_mode, quiz_index, quiz_answers }
  verbs: [],
  verb_filter: "all",
  tryout_token: null,
  tryout_timer_id: null,
  tryout_seconds_left: 300,
  tryout_questions: [],
  tryout_models_used: [],
  tryout_answers: [],
  tryout_current_index: 0,
  reading_index: 0,
  tryout_streak: 0,
  tryout_best_streak: 0,
  tryout_total_rp: 0
};

// ---------------------------------------------------------------------------
// 4. ANTI-SPAM & MOOD HELPERS
// ---------------------------------------------------------------------------
function normalizeText(str) {
  return String(str || "").toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
}

function similarityRatio(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const bigrams = (s) => {
    const set = new Set();
    for (let i = 0; i < s.length - 1; i++) set.add(s.slice(i, i + 2));
    return set;
  };
  const setA = bigrams(a);
  const setB = bigrams(b);
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  setA.forEach((bg) => { if (setB.has(bg)) intersection++; });
  return (2 * intersection) / (setA.size + setB.size);
}

function checkIsSpam(message) {
  const norm = normalizeText(message);
  if (!norm) return false;
  return state.recent_messages.some((prev) => similarityRatio(norm, prev) >= 0.85);
}

function recordRecentMessage(message) {
  const norm = normalizeText(message);
  if (!norm) return;
  state.recent_messages.push(norm);
  if (state.recent_messages.length > 3) state.recent_messages.shift();
}

function getTutorProfile() {
  const availableVoiceIds = state.available_voice_providers.map((provider) => provider.id);
  const activeVoiceProvider = state.voice_provider === "auto"
    ? (availableVoiceIds.includes("elevenlabs")
      ? "elevenlabs"
      : (availableVoiceIds.includes("cartesia") ? "cartesia" : "browser"))
    : state.voice_provider;

  if (activeVoiceProvider === "cartesia") {
    return { id: "milo", name: "Milo", avatar: "milo-avatar.svg" };
  }
  return { id: "liam", name: "Liam", avatar: "liam-avatar.svg" };
}

function getTutorProfileById(tutorId) {
  return tutorId === "milo"
    ? { id: "milo", name: "Milo", avatar: "milo-avatar.svg" }
    : { id: "liam", name: "Liam", avatar: "liam-avatar.svg" };
}

function createTutorAvatarElement(profile = getTutorProfile()) {
  const avatar = document.createElement("div");
  avatar.className = "msg-avatar";
  avatar.dataset.profile = profile.id;
  avatar.setAttribute("aria-label", `${profile.name} avatar`);

  const image = document.createElement("img");
  image.src = profile.avatar;
  image.alt = `${profile.name} avatar`;
  image.draggable = false;
  avatar.appendChild(image);
  return avatar;
}

function animateChatMessage(element) {
  if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.gsap && typeof window.gsap.fromTo === "function") {
    window.gsap.fromTo(
      element,
      { autoAlpha: 0, y: 14, scale: 0.985 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "power3.out", clearProps: "transform" }
    );
  } else {
    element.classList.add("chat-message-enter");
  }
}

function tutorNamedText(text, tutorName = getTutorProfile().name) {
  return String(text || "").replace(/\b(?:Liam|Milo)\b/gi, tutorName);
}

function renderTutorIdentity() {
  const profile = getTutorProfile();
  const nameElement = document.getElementById("tutor-name");
  const avatarElement = document.getElementById("tutor-avatar");
  if (nameElement) nameElement.textContent = profile.name;
  if (avatarElement && avatarElement.dataset.profile !== profile.id) {
    avatarElement.textContent = "";
    const image = document.createElement("img");
    image.src = profile.avatar;
    image.alt = "";
    image.draggable = false;
    avatarElement.appendChild(image);
    avatarElement.dataset.profile = profile.id;
  }
  if (avatarElement) avatarElement.setAttribute("aria-label", `${profile.name} avatar`);
  // Existing message bubbles keep the tutor identity captured when they were created.
  document.title = "ELS — English Learning Students";

  const tutorTab = document.querySelector('[data-i18n="tabTutor"]');
  if (tutorTab) {
    tutorTab.textContent = tutorNamedText(I18N[state.ui_language].tabTutor, profile.name);
  }
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = I18N[state.ui_language][element.getAttribute("data-i18n")];
    if (value && /\b(?:Liam|Milo)\b/i.test(value)) element.textContent = tutorNamedText(value, profile.name);
  });

  const moodPill = document.getElementById("mood-pill");
  if (moodPill) {
    moodPill.title = state.ui_language === "id"
      ? `Nada ${profile.name} berubah mengikuti percakapan`
      : `${profile.name}'s tone adapts to the conversation`;
  }

  // Do not rebrand historical message headers or tutor introductions here.
  // This function only updates the currently selected tutor's static UI labels.
}

function updateMoodUI(mood) {
  state.active_mood = mood;
  document.body.setAttribute("data-mood", mood);

  const emojiMap = { chill: "😄", angry: "😤", sarcastic: "🙄" };
  const labelMap = {
    chill: state.ui_language === "id" ? "Ramah" : "Friendly",
    angry: state.ui_language === "id" ? "Kesal" : "Annoyed",
    sarcastic: state.ui_language === "id" ? "Menyindir" : "Teasing"
  };

  document.getElementById("mood-emoji").textContent = emojiMap[mood] || "";
  document.getElementById("mood-label").textContent = labelMap[mood] || "Friendly";
  document.getElementById("mood-pill").title = state.ui_language === "id"
    ? `Nada ${getTutorProfile().name} berubah mengikuti percakapan`
    : `${getTutorProfile().name}'s tone adapts to the conversation`;
}

// ---------------------------------------------------------------------------
// 5. DUAL-LANGUAGE WEB SPEECH API (en-US & id-ID) — NATURAL VOICE SELECTION
// ---------------------------------------------------------------------------
let cachedVoices = [];
if ("speechSynthesis" in window) {
  const refreshVoices = () => { cachedVoices = window.speechSynthesis.getVoices(); };
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

function cleanSpeechText(text) {
  return String(text || "")
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, "")
    .replace(/[*_`#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pickBestVoice(lang) {
  const voices = cachedVoices.length ? cachedVoices : window.speechSynthesis.getVoices();
  if (lang.startsWith("en")) {
    return (
      voices.find((v) => v.name.includes("Aria Online (Natural)")) ||
      voices.find((v) => v.name.includes("Guy Online (Natural)")) ||
      voices.find((v) => v.name.includes("Google US English")) ||
      voices.find((v) => v.lang === "en-US") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en"))
    );
  }
  return (
    voices.find((v) => v.name.includes("Gadis Online (Natural)")) ||
    voices.find((v) => v.name.includes("Google Bahasa Indonesia")) ||
    voices.find((v) => v.lang === "id-ID") ||
    voices.find((v) => v.lang.toLowerCase().startsWith("id"))
  );
}

let activeAudio = null;
let activeAudioUrl = null;

function speakWithBrowserFallback(cleaned, lang = "en-US") {
  if (!("speechSynthesis" in window) || !cleaned) return;
  window.speechSynthesis.cancel();
  const best = pickBestVoice(lang);
  const chunks = cleaned.match(/[^.!?]+[.!?]*/g) || [cleaned];

  chunks.forEach((chunk) => {
    const part = chunk.trim();
    if (!part) return;
    const utter = new SpeechSynthesisUtterance(part);
    utter.lang = lang;
    utter.rate = 1.05;
    utter.pitch = 1.05;
    if (best) utter.voice = best;
    window.speechSynthesis.speak(utter);
  });
}

async function speakText(text, lang = "en-US") {
  const cleaned = cleanSpeechText(text);
  if (!cleaned) return;

  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
  if (activeAudioUrl) {
    URL.revokeObjectURL(activeAudioUrl);
    activeAudioUrl = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();

  const availableVoiceIds = state.available_voice_providers.map((provider) => provider.id);
  const providerToUse = state.voice_provider === "auto"
    ? (availableVoiceIds.includes("elevenlabs")
      ? "elevenlabs"
      : (availableVoiceIds.includes("cartesia") ? "cartesia" : "browser"))
    : state.voice_provider;
  if (providerToUse === "browser") {
    speakWithBrowserFallback(cleaned, lang);
    return;
  }

  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider: providerToUse, text: cleaned, lang })
    });
    if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);
    const blob = await res.blob();
    activeAudioUrl = URL.createObjectURL(blob);
    activeAudio = new Audio(activeAudioUrl);
    await activeAudio.play();
  } catch (err) {
    console.warn(`${providerToUse} TTS unavailable, using browser voice:`, err.message);
    speakWithBrowserFallback(cleaned, lang);
  }
}

function attachSpeechRecognition(buttonEl, inputEl, getLangFn) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    buttonEl.title = "Speech Recognition not supported in this browser";
    buttonEl.disabled = true;
    return;
  }

  let recognition = null;
  let isListening = false;

  buttonEl.addEventListener("click", () => {
    if (isListening && recognition) {
      recognition.stop();
      return;
    }
    recognition = new SpeechRec();
    recognition.lang = getLangFn();
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      buttonEl.classList.add("listening");
    };
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        inputEl.value = inputEl.value ? `${inputEl.value} ${transcript}` : transcript;
      }
    };
    recognition.onerror = () => {
      isListening = false;
      buttonEl.classList.remove("listening");
    };
    recognition.onend = () => {
      isListening = false;
      buttonEl.classList.remove("listening");
    };
    recognition.start();
  });
}

// ---------------------------------------------------------------------------
// 6. SAFE DOM RENDERING FOR CHAT BUBBLES (XSS PROTECTED)
// ---------------------------------------------------------------------------
function appendUserBubble(text, options = {}) {
  document.getElementById("panel-tutor")?.classList.add("chat-started");
  const box = document.getElementById("chat-messages");
  const row = document.createElement("div");
  row.className = "msg msg-user";

  const bubble = document.createElement("div");
  bubble.className = "msg-user-bubble";
  bubble.textContent = text;
  row.appendChild(bubble);
  box.appendChild(row);
  if (options.animate !== false) animateChatMessage(row);
  if (options.scroll !== false) box.scrollTop = box.scrollHeight;
}

function appendAiBubble(data, profile = getTutorProfile(), options = {}) {
  document.getElementById("panel-tutor")?.classList.add("chat-started");
  const box = document.getElementById("chat-messages");
  const row = document.createElement("div");
  row.className = "msg msg-ai";

  const avatar = createTutorAvatarElement(profile);
  const content = document.createElement("div");
  content.className = "msg-content";

  const header = document.createElement("div");
  header.className = "msg-ai-header";
  const moodLabel = {
    chill: state.ui_language === "id" ? "Ramah" : "Friendly",
    angry: state.ui_language === "id" ? "Kesal" : "Annoyed",
    sarcastic: state.ui_language === "id" ? "Menyindir" : "Teasing"
  }[data.current_mood] || (state.ui_language === "id" ? "Ramah" : "Friendly");
  const providerLabels = { gemini: "Gemini", groq: "Groq", openai: "OpenAI" };
  const providerLabel = providerLabels[data.provider];
  header.dataset.mood = data.current_mood || "chill";
  header.dataset.modelProvider = providerLabel || "";
  header.dataset.voiceProfile = profile.id;
  header.textContent = `${profile.name} • ${moodLabel}${providerLabel ? ` • ${providerLabel}` : ""}`;
  content.appendChild(header);

  const engP = document.createElement("p");
  engP.textContent = noEmoji(data.english_reply || "");
  if (data.isWelcome) engP.classList.add("welcome-message-en");
  content.appendChild(engP);

  // Collapsible Indonesian Translation & Grammar Breakdown
  const indoBox = document.createElement("div");
  indoBox.className = "indo-box";
  indoBox.hidden = options.showTranslation !== true;

  const indoText = document.createElement("p");
  indoText.textContent = `ID · ${noEmoji(data.indo_translation || "")}`;
  if (data.isWelcome) indoText.classList.add("welcome-message-id");
  indoBox.appendChild(indoText);

  if (data.grammar_tip_id) {
    const tipP = document.createElement("p");
    tipP.className = "tip-text";
    tipP.textContent = noEmoji(data.grammar_tip_id);
    indoBox.appendChild(tipP);
  }
  content.appendChild(indoBox);

  const actions = document.createElement("div");
  actions.className = "msg-actions";

  const btnTranslate = document.createElement("button");
  btnTranslate.type = "button";
  btnTranslate.className = "mini-btn";
  btnTranslate.textContent = "Artikan / Explain in Indo";
  btnTranslate.addEventListener("click", () => {
    indoBox.hidden = !indoBox.hidden;
  });

  const btnSpeakEn = document.createElement("button");
  btnSpeakEn.type = "button";
  btnSpeakEn.className = "mini-btn";
  btnSpeakEn.textContent = "Listen (EN)";
  btnSpeakEn.addEventListener("click", () => speakText(data.english_reply, "en-US"));

  const btnSpeakId = document.createElement("button");
  btnSpeakId.type = "button";
  btnSpeakId.className = "mini-btn";
  btnSpeakId.textContent = "Dengarkan (ID)";
  btnSpeakId.addEventListener("click", () => {
    indoBox.hidden = false;
    speakText(`${data.indo_translation || ""}. ${data.grammar_tip_id || ""}`, "id-ID");
  });

  actions.append(btnTranslate, btnSpeakEn, btnSpeakId);
  content.appendChild(actions);

  row.append(avatar, content);
  box.appendChild(row);
  if (options.animate !== false) animateChatMessage(row);
  if (options.scroll !== false) box.scrollTop = box.scrollHeight;
}

// ---------------------------------------------------------------------------
// 6A. CHAT SESSIONS & ACCOUNT-SCOPED HISTORY
// ---------------------------------------------------------------------------
const CHAT_SESSION_LIMIT = 40;

function createChatSessionId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
  return "chat-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
}

function getChatSessionsCollection(user = state.auth_user) {
  if (!db || !user) return null;
  return db.collection("users").doc(user.uid).collection("chatSessions");
}

function getLocalChatSessionsKey() {
  return state.auth_user
    ? "els_chat_sessions_user_" + state.auth_user.uid + "_v1"
    : "els_chat_sessions_guest_v1";
}

function readLocalChatSessions() {
  try {
    const value = JSON.parse(localStorage.getItem(getLocalChatSessionsKey()) || "[]");
    return Array.isArray(value) ? value : [];
  } catch (error) {
    console.warn("Could not read local chat history:", error.message);
    return [];
  }
}

function writeLocalChatSession(session) {
  try {
    const existing = readLocalChatSessions().filter((item) => item.id !== session.id);
    existing.unshift(JSON.parse(JSON.stringify(session)));
    const limited = existing.sort((a, b) => Number(b.updated_at || 0) - Number(a.updated_at || 0)).slice(0, CHAT_SESSION_LIMIT);
    localStorage.setItem(getLocalChatSessionsKey(), JSON.stringify(limited));
    state.chat_sessions = limited;
    renderChatHistoryList();
  } catch (error) {
    console.warn("Could not save local chat history:", error.message);
    setChatHistoryStatus(state.ui_language === "id"
      ? "Penyimpanan browser penuh atau tidak tersedia."
      : "Browser storage is full or unavailable.");
  }
}

function upsertChatSessionSummary(session) {
  const summary = {
    id: session.id,
    title: session.title,
    preview: session.preview,
    tutor_id: session.tutor_id,
    tutor_name: session.tutor_name,
    tutor_avatar: session.tutor_avatar,
    voice_provider: session.voice_provider,
    ai_provider: session.ai_provider,
    created_at: session.created_at,
    updated_at: session.updated_at,
    message_count: session.message_count || (session.messages || []).length,
    lesson_id: session.lesson_id || null,
    lesson_title: session.lesson_title || null,
    lesson_mission: session.lesson_mission || null,
    lesson_role: session.lesson_role || null,
    lesson_starter_prompt: session.lesson_starter_prompt || null,
    lesson_quiz_mode: Boolean(session.lesson_quiz_mode),
    lesson_quiz_index: Number(session.lesson_quiz_index || 0),
    lesson_quiz_answers: Array.isArray(session.lesson_quiz_answers) ? session.lesson_quiz_answers : [],
    lesson_quiz_complete: Boolean(session.lesson_quiz_complete),
    lesson_quiz_result: session.lesson_quiz_result || null
  };
  if (!state.auth_user || !db) summary.messages = session.messages || [];
  state.chat_sessions = [summary, ...state.chat_sessions.filter((item) => item.id !== session.id)]
    .sort((a, b) => Number(b.updated_at || 0) - Number(a.updated_at || 0))
    .slice(0, CHAT_SESSION_LIMIT);
  renderChatHistoryList();
}

function setChatHistoryStatus(message) {
  const status = document.getElementById("chat-history-status");
  if (!status) return;
  status.textContent = message || "";
  status.hidden = !message;
}

function renderChatHistoryList() {
  const list = document.getElementById("chat-history-list");
  if (!list) return;
  list.textContent = "";
  const sessions = [...state.chat_sessions].sort((a, b) => Number(b.updated_at || 0) - Number(a.updated_at || 0));
  if (!sessions.length) {
    const empty = document.createElement("p");
    empty.className = "chat-history-empty";
    empty.textContent = state.ui_language === "id" ? "Belum ada percakapan" : "No conversations yet";
    list.appendChild(empty);
    return;
  }

  sessions.forEach((session) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "chat-history-item";
    item.dataset.chatSessionId = session.id;
    item.setAttribute("aria-current", String(session.id === state.active_chat_session_id));
    item.title = session.title || (state.ui_language === "id" ? "Percakapan baru" : "New conversation");

    const title = document.createElement("span");
    title.className = "chat-history-item-title";
    title.textContent = session.title || (state.ui_language === "id" ? "Percakapan baru" : "New conversation");
    const preview = document.createElement("span");
    preview.className = "chat-history-item-preview";
    preview.textContent = session.preview || (session.tutor_name || "AI Tutor");
    const meta = document.createElement("span");
    meta.className = "chat-history-item-meta";
    const tutor = document.createElement("span");
    tutor.textContent = session.tutor_name || "AI Tutor";
    const date = document.createElement("time");
    const updatedAt = Number(session.updated_at || session.created_at || Date.now());
    date.dateTime = new Date(updatedAt).toISOString();
    date.textContent = new Date(updatedAt).toLocaleDateString(state.ui_language === "id" ? "id-ID" : "en-US", {
      month: "short",
      day: "numeric"
    });
    meta.append(tutor, date);
    item.append(title, preview, meta);
    list.appendChild(item);
  });
}

function clearChatMessageView() {
  const box = document.getElementById("chat-messages");
  if (box) box.textContent = "";
  document.getElementById("panel-tutor")?.classList.remove("chat-started");
}

function createChatSession(profile = getTutorProfile()) {
  const now = Date.now();
  const session = {
    id: createChatSessionId(),
    title: state.ui_language === "id" ? "Percakapan baru" : "New conversation",
    preview: "",
    tutor_id: profile.id,
    tutor_name: profile.name,
    tutor_avatar: profile.avatar,
    voice_provider: state.voice_provider,
    ai_provider: state.ai_provider,
    created_at: now,
    updated_at: now,
    message_count: 0,
    messages: []
  };
  state.current_chat_session = session;
  state.active_chat_session_id = session.id;
  state.roleplay = null;
  state.mission_review_in_progress = false;
  state.mission_quiz_loading = false;
  syncRoleplayBanner();
  state.chat_history = [];
  state.chat_retry_message = null;
  state.recent_messages = [];
  state.mistake_count = 0;
  updateMoodUI("chill");
  clearChatMessageView();
  renderChatHistoryList();
  setChatHistoryStatus("");
  return session;
}

function ensureActiveChatSession(profile = getTutorProfile()) {
  const current = state.current_chat_session;
  if (!current || current.tutor_id !== profile.id) return createChatSession(profile);
  current.tutor_name = profile.name;
  current.tutor_avatar = profile.avatar;
  current.voice_provider = state.voice_provider;
  current.ai_provider = state.ai_provider;
  return current;
}

function renderStoredChatMessages(session) {
  clearChatMessageView();
  const messages = Array.isArray(session.messages) ? session.messages : [];
  if (session.lesson_id && session.lesson_starter_prompt && !session.lesson_quiz_mode) {
    appendAiBubble({
      english_reply: session.lesson_starter_prompt,
      indo_translation: "",
      grammar_tip_id: "",
      current_mood: "chill"
    }, getTutorProfileById(session.tutor_id), { animate: false, scroll: false });
  }
  messages.forEach((message) => {
    if (
      session.lesson_quiz_mode &&
      !session.lesson_quiz_complete &&
      message.role === "model" &&
      message.provider === "mission-quiz-question" &&
      Number(message.quiz_question_index) === Number(session.lesson_quiz_index || 0)
    ) return;
    if (message.role === "user") {
      appendUserBubble(message.text || "", { animate: false, scroll: false });
      return;
    }
    if (message.role === "model") {
      const profile = getTutorProfileById(message.tutor_id || session.tutor_id);
      appendAiBubble({
        english_reply: message.english_reply || message.text || "",
        indo_translation: message.indo_translation || "",
        grammar_tip_id: message.grammar_tip_id || "",
        current_mood: message.mood || "chill",
        provider: message.provider || ""
      }, profile, {
        animate: false,
        scroll: false,
        showTranslation: (message.provider === "mission-quiz" || message.provider === "mission-quiz-question") && state.ui_language === "id"
      });
    }
  });
  const lastAssistant = [...messages].reverse().find((message) => message.role === "model");
  updateMoodUI(lastAssistant?.mood || "chill");
  const box = document.getElementById("chat-messages");
  if (box) box.scrollTop = box.scrollHeight;
}

async function loadChatSessionsForUser(user) {
  if (typeof state.chat_sessions_unsubscribe === "function") state.chat_sessions_unsubscribe();
  state.chat_sessions_unsubscribe = null;
  const watchGeneration = ++state.chat_sessions_watch_generation;
  state.chat_open_generation += 1;
  state.chat_sessions = [];
  state.current_chat_session = null;
  state.active_chat_session_id = null;
  state.chat_history = [];
  state.roleplay = null;
  state.mission_review_in_progress = false;
  syncRoleplayBanner();
  clearChatMessageView();
  setChatHistoryStatus("");
  renderChatHistoryList();

  const collection = getChatSessionsCollection(user);
  if (!user || !collection) {
    state.chat_sessions = readLocalChatSessions();
    renderChatHistoryList();
    return;
  }

  state.chat_sessions_unsubscribe = collection
    .orderBy("updated_at", "desc")
    .limit(CHAT_SESSION_LIMIT)
    .onSnapshot((snapshot) => {
      if (watchGeneration !== state.chat_sessions_watch_generation) return;
      const remoteSessions = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        messages: []
      }));
      state.chat_sessions = remoteSessions;
      renderChatHistoryList();
    }, (error) => {
      if (watchGeneration !== state.chat_sessions_watch_generation) return;
      console.warn("Could not sync account chat history:", error.message);
      state.chat_sessions = readLocalChatSessions();
      renderChatHistoryList();
      setChatHistoryStatus(state.ui_language === "id"
        ? "Sinkronisasi cloud belum tersedia. Riwayat disimpan di perangkat ini."
        : "Cloud sync is unavailable. History is stored on this device.");
    });
}

async function openChatSession(sessionId) {
  if (state.chat_request_in_progress || state.mission_review_in_progress || state.mission_quiz_loading) return;
  const summary = state.chat_sessions.find((item) => item.id === sessionId);
  if (!summary) return;
  const openGeneration = ++state.chat_open_generation;
  setChatHistoryStatus(state.ui_language === "id" ? "Memuat percakapan..." : "Loading conversation...");

  let messages = Array.isArray(summary.messages) ? summary.messages : [];
  const collection = getChatSessionsCollection();
  if (state.auth_user && collection) {
    try {
      const snapshot = await collection.doc(sessionId).collection("messages").orderBy("sequence", "asc").get();
      messages = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.warn("Could not load account conversation:", error.message);
      setChatHistoryStatus(state.ui_language === "id"
        ? "Percakapan cloud gagal dimuat. Periksa aturan Firestore."
        : "Cloud conversation could not be loaded. Check Firestore rules.");
      return;
    }
  }
  if (openGeneration !== state.chat_open_generation) return;

  const session = { ...summary, messages };
  state.current_chat_session = session;
  state.active_chat_session_id = session.id;
  if (session.lesson_id) {
    const lesson = state.learning_scenarios.find((item) => item.id === session.lesson_id);
    state.roleplay = {
      id: session.lesson_id,
      title: session.lesson_title || (lesson ? (state.ui_language === "id" ? lesson.title_id : lesson.title_en) : "Roleplay mission"),
      mission: session.lesson_mission || (lesson ? (state.ui_language === "id" ? lesson.mission_id : lesson.mission_en) : ""),
      role: session.lesson_role || (lesson ? lesson.role_en : ""),
      icon: lesson ? lesson.icon : "🎯",
      starter_prompt: session.lesson_starter_prompt || (lesson ? lesson.starter_prompt : ""),
      transcript: [
        ...(session.lesson_starter_prompt && !session.lesson_quiz_mode
          ? [{ role: "tutor", text: session.lesson_starter_prompt }]
          : []),
        ...messages.map((message) => ({
          role: message.role === "user" ? "student" : "tutor",
          text: message.text || message.english_reply || ""
        })).filter((message) => message.text)
      ],
      quiz_mode: Boolean(session.lesson_quiz_mode),
      quiz_index: Number(session.lesson_quiz_index || 0),
      quiz_answers: Array.isArray(session.lesson_quiz_answers) ? session.lesson_quiz_answers : [],
      quiz_complete: Boolean(session.lesson_quiz_complete),
      total_questions: 5,
      last_review: session.lesson_quiz_result || null
    };
  } else {
    state.roleplay = null;
  }
  state.mission_review_in_progress = false;
  state.mission_quiz_loading = false;
  syncRoleplayBanner();
  state.chat_history = messages
    .filter((message) => message.role === "user" || message.role === "model")
    .map((message) => ({ role: message.role, text: message.text || message.english_reply || "" }));
  state.chat_retry_message = null;
  state.recent_messages = messages.filter((message) => message.role === "user").slice(-3).map((message) => normalizeText(message.text));
  state.mistake_count = 0;

  const desiredVoice = session.tutor_id === "milo"
    ? "cartesia"
    : (session.voice_provider === "cartesia" ? "elevenlabs" : (session.voice_provider || "auto"));
  const allowedVoice = state.available_voice_providers.some((provider) => provider.id === desiredVoice);
  state.voice_provider = desiredVoice === "auto" || allowedVoice ? desiredVoice : "auto";
  if (session.ai_provider && (session.ai_provider === "auto" || state.available_providers.some((provider) => provider.id === session.ai_provider))) {
    state.ai_provider = session.ai_provider;
  }
  try {
    localStorage.setItem("voice_provider", state.voice_provider);
    localStorage.setItem("chat_provider", state.ai_provider);
  } catch (error) {
    console.warn("Could not save restored provider preferences:", error.message);
  }
  renderVoiceProviderOptions();
  renderChatProviderOptions();
  renderStoredChatMessages(session);
  if (state.roleplay?.quiz_mode && !state.roleplay.quiz_complete && state.roleplay.quiz_index < state.roleplay.total_questions) {
    await loadMissionQuizQuestion(state.roleplay.quiz_index);
  } else if (state.roleplay?.quiz_mode && !state.roleplay.quiz_complete && state.roleplay.quiz_index >= state.roleplay.total_questions) {
    appendMissionQuizContinue(state.roleplay.quiz_index, state.roleplay.total_questions);
  } else if (state.roleplay?.quiz_mode && state.roleplay.last_review) {
    const saved = state.learning_progress[state.roleplay.id] || {};
    renderMissionReviewResult(state.roleplay.last_review, { ...saved, xp_gained: 0 });
  }
  renderChatHistoryList();
  setChatHistoryStatus("");
  document.getElementById("chat-input")?.focus();
}

async function persistChatTurn(session, messages) {
  const collection = getChatSessionsCollection();
  const metadata = {
    title: session.title,
    preview: session.preview,
    tutor_id: session.tutor_id,
    tutor_name: session.tutor_name,
    tutor_avatar: session.tutor_avatar,
    voice_provider: session.voice_provider,
    ai_provider: session.ai_provider,
    created_at: session.created_at,
    updated_at: session.updated_at,
    message_count: session.message_count,
    lesson_id: session.lesson_id || null,
    lesson_title: session.lesson_title || null,
    lesson_mission: session.lesson_mission || null,
    lesson_role: session.lesson_role || null,
    lesson_starter_prompt: session.lesson_starter_prompt || null,
    lesson_quiz_mode: Boolean(session.lesson_quiz_mode),
    lesson_quiz_index: Number(session.lesson_quiz_index || 0),
    lesson_quiz_answers: Array.isArray(session.lesson_quiz_answers) ? session.lesson_quiz_answers : [],
    lesson_quiz_complete: Boolean(session.lesson_quiz_complete),
    lesson_quiz_result: session.lesson_quiz_result || null
  };

  if (collection) {
    try {
      const sessionRef = collection.doc(session.id);
      await sessionRef.set(metadata, { merge: true });
      const batch = db.batch();
      messages.forEach((message) => {
        const messageData = {
          role: message.role,
          text: message.text,
          sequence: message.sequence,
          created_at: message.created_at,
          tutor_id: message.tutor_id || session.tutor_id,
          tutor_name: message.tutor_name || session.tutor_name,
          tutor_avatar: message.tutor_avatar || session.tutor_avatar,
          mood: message.mood || "chill",
          provider: message.provider || "",
          english_reply: message.english_reply || "",
          indo_translation: message.indo_translation || "",
          grammar_tip_id: message.grammar_tip_id || "",
          is_mistake: Boolean(message.is_mistake),
          quiz_question_index: Number.isInteger(message.quiz_question_index) ? message.quiz_question_index : null
        };
        batch.set(sessionRef.collection("messages").doc(String(message.sequence).padStart(8, "0")), messageData);
      });
      batch.update(sessionRef, metadata);
      await batch.commit();
      upsertChatSessionSummary(session);
      setChatHistoryStatus("");
      return;
    } catch (error) {
      console.warn("Could not persist chat history to Firestore:", error.message);
      writeLocalChatSession(session);
      setChatHistoryStatus(state.ui_language === "id"
        ? "Sinkronisasi cloud gagal. Salinan riwayat disimpan di perangkat ini."
        : "Cloud sync failed. A local copy was saved on this device.");
      return;
    }
  }

  writeLocalChatSession(session);
}

function queueChatPersistence(session, messages = []) {
  if (!session) return Promise.resolve();
  const previous = session._persistenceQueue || Promise.resolve();
  const next = previous
    .catch(() => undefined)
    .then(() => persistChatTurn(session, messages));
  session._persistenceQueue = next.catch((error) => {
    console.warn("Queued chat persistence failed:", error?.message || String(error));
  });
  return session._persistenceQueue;
}

async function saveChatTurn(userText, response, profile) {
  const session = ensureActiveChatSession(profile);
  const now = Date.now();
  const startSequence = session.messages.length;
  const userMessage = {
    role: "user",
    text: userText,
    sequence: startSequence,
    created_at: now,
    tutor_id: profile.id,
    tutor_name: profile.name,
    tutor_avatar: profile.avatar
  };
  const assistantMessage = {
    role: "model",
    text: response.english_reply || "",
    english_reply: response.english_reply || "",
    indo_translation: response.indo_translation || "",
    grammar_tip_id: response.grammar_tip_id || "",
    is_mistake: Boolean(response.is_mistake),
    mood: response.current_mood || "chill",
    provider: response.provider || "",
    sequence: startSequence + 1,
    created_at: now + 1,
    tutor_id: profile.id,
    tutor_name: profile.name,
    tutor_avatar: profile.avatar
  };

  session.messages.push(userMessage, assistantMessage);
  session.title = startSequence === 0 ? userText.slice(0, 46) : (session.title || userText.slice(0, 46));
  session.preview = String(response.english_reply || "").slice(0, 100);
  session.updated_at = now + 1;
  session.message_count = session.messages.length;
  session.voice_provider = state.voice_provider;
  session.ai_provider = state.ai_provider;
  state.chat_history.push({ role: "user", text: userText }, { role: "model", text: response.english_reply || "" });
  await persistChatTurn(session, [userMessage, assistantMessage]);
}

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// 7. API CALLS (/api/chat.js & /api/tryout.js)
// ---------------------------------------------------------------------------
function renderChatProviderOptions() {
  const button = document.getElementById("chat-model-button");
  const buttonLabel = document.getElementById("chat-model-button-label");
  const menu = document.getElementById("chat-model-menu");
  if (!button || !buttonLabel || !menu) return;

  if (!state.available_providers.some((provider) => provider.id === state.ai_provider)) {
    state.ai_provider = "auto";
  }

  const isIndonesian = state.ui_language === "id";
  const autoLabel = isIndonesian ? "Otomatis" : "Auto";
  const selectedProvider = state.available_providers.find((provider) => provider.id === state.ai_provider);
  const selectedLabel = selectedProvider ? selectedProvider.label : autoLabel;
  const modelLabel = isIndonesian ? "Model AI" : "AI model";
  buttonLabel.textContent = `${modelLabel} · ${selectedLabel}`;
  button.setAttribute("aria-label", `${modelLabel}: ${selectedLabel}`);
  button.title = `${modelLabel}: ${selectedLabel}`;
  menu.setAttribute("aria-label", isIndonesian ? "Pilih model AI" : "Choose an AI model");
  menu.textContent = "";

  const addMenuOption = (providerId, label, available = true, title = "") => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "chat-model-option";
    option.role = "menuitemradio";
    option.dataset.provider = providerId;
    option.disabled = !available;
    option.setAttribute("aria-checked", String(state.ai_provider === providerId));
    if (title) option.title = title;

    const text = document.createElement("span");
    text.textContent = label;
    const check = document.createElement("span");
    check.className = "chat-model-check";
    check.textContent = state.ai_provider === providerId ? "✓" : "";
    option.append(text, check);
    menu.appendChild(option);
  };

  addMenuOption(
    "auto",
    isIndonesian ? "Otomatis · cadangan" : "Auto · failover"
  );
  state.provider_catalog.forEach((provider) => {
    const label = provider.available
      ? provider.label
      : `${provider.label} · ${isIndonesian ? "perlu key" : "key needed"}`;
    const title = provider.available
      ? ""
      : (isIndonesian
        ? "Tambahkan key provider ini di konfigurasi server untuk mengaktifkan"
        : "Add this provider's key in server settings to enable");
    addMenuOption(provider.id, label, provider.available, title);
  });
}

async function loadChatProviders() {
  if (!document.getElementById("chat-model-menu")) return;

  try {
    const res = await fetch("/api/chat", { method: "GET", cache: "no-store" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not load AI providers");

    state.provider_catalog = Array.isArray(data.providers) ? data.providers : [];
    state.available_providers = state.provider_catalog.filter((provider) => provider.available);

    let savedProvider = "auto";
    try {
      savedProvider = localStorage.getItem("chat_provider") || "auto";
    } catch (err) {
      console.warn("Could not read saved AI provider:", err.message);
    }

    state.ai_provider = savedProvider === "auto" ||
      state.available_providers.some((provider) => provider.id === savedProvider)
      ? savedProvider
      : "auto";
    renderChatProviderOptions();
  } catch (err) {
    console.warn("Could not load AI providers:", err.message);
    state.provider_catalog = [];
    state.available_providers = [];
    state.ai_provider = "auto";
    renderChatProviderOptions();
  }
}

function isVoiceProviderAvailable(provider) {
  return Boolean(provider.available) &&
    (provider.id !== "browser" || "speechSynthesis" in window);
}

function renderVoiceProviderOptions() {
  const button = document.getElementById("chat-voice-button");
  const buttonLabel = document.getElementById("chat-voice-button-label");
  const menu = document.getElementById("chat-voice-menu");
  if (!button || !buttonLabel || !menu) return;

  const isIndonesian = state.ui_language === "id";
  const availableVoiceIds = state.voice_provider_catalog
    .filter(isVoiceProviderAvailable)
    .map((provider) => provider.id);
  if (state.voice_provider !== "auto" && !availableVoiceIds.includes(state.voice_provider)) {
    state.voice_provider = "auto";
  }

  const elevenLabsAvailable = availableVoiceIds.includes("elevenlabs");
  const cartesiaAvailable = availableVoiceIds.includes("cartesia");
  const autoProviderLabel = elevenLabsAvailable
    ? "ElevenLabs"
    : (cartesiaAvailable ? "Cartesia" : (isIndonesian ? "suara perangkat" : "browser voice"));
  const autoLabel = isIndonesian
    ? `Otomatis · ${autoProviderLabel}`
    : `Auto · ${autoProviderLabel}`;
  const providerLabel = (provider) => provider.id === "browser"
    ? (isIndonesian ? "Suara perangkat" : "Browser voice")
    : provider.label;
  const selectedProvider = state.voice_provider_catalog.find((provider) => provider.id === state.voice_provider);
  const selectedLabel = state.voice_provider === "auto"
    ? autoLabel
    : (selectedProvider ? providerLabel(selectedProvider) : autoLabel);
  const voiceLabel = isIndonesian ? "Voice AI" : "AI voice";
  buttonLabel.textContent = `${voiceLabel} · ${selectedLabel}`;
  button.setAttribute("aria-label", `${voiceLabel}: ${selectedLabel}`);
  button.title = `${voiceLabel}: ${selectedLabel}`;
  menu.setAttribute("aria-label", isIndonesian ? "Pilih sumber Voice AI" : "Choose a voice provider");
  menu.textContent = "";

  const addMenuOption = (providerId, label, available = true) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "chat-model-option";
    option.role = "menuitemradio";
    option.dataset.voiceProvider = providerId;
    option.disabled = !available;
    option.setAttribute("aria-checked", String(state.voice_provider === providerId));

    const text = document.createElement("span");
    text.textContent = label;
    const check = document.createElement("span");
    check.className = "chat-model-check";
    check.textContent = state.voice_provider === providerId ? "✓" : "";
    option.append(text, check);
    menu.appendChild(option);
  };

  addMenuOption("auto", autoLabel);
  state.voice_provider_catalog.forEach((provider) => {
    const name = providerLabel(provider);
    const available = isVoiceProviderAvailable(provider);
    const label = available
      ? name
      : `${name} · ${provider.id === "browser"
        ? (isIndonesian ? "tidak didukung" : "not supported")
        : (isIndonesian ? "perlu API key" : "API key needed")}`;
    addMenuOption(provider.id, label, available);
  });
  renderTutorIdentity();
}

async function loadVoiceProviders() {
  if (!document.getElementById("chat-voice-menu")) return;

  try {
    const res = await fetch("/api/tts", { method: "GET", cache: "no-store" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not load voice providers");

    state.voice_provider_catalog = Array.isArray(data.providers) ? data.providers : [];
    state.available_voice_providers = state.voice_provider_catalog.filter(isVoiceProviderAvailable);
    let savedProvider = "auto";
    try {
      savedProvider = localStorage.getItem("voice_provider") || "auto";
    } catch (err) {
      console.warn("Could not read saved voice provider:", err.message);
    }

    state.voice_provider = savedProvider === "auto" ||
      state.available_voice_providers.some((provider) => provider.id === savedProvider)
      ? savedProvider
      : "auto";
    renderVoiceProviderOptions();
  } catch (err) {
    console.warn("Could not load voice providers:", err.message);
    state.voice_provider_catalog = [{ id: "browser", label: "Browser voice", available: true }];
    state.available_voice_providers = state.voice_provider_catalog.filter(isVoiceProviderAvailable);
    state.voice_provider = "auto";
    renderVoiceProviderOptions();
  }
}

async function callChatApi(payload, assistantName = getTutorProfile().name) {
  await voiceProvidersReady;
  let res;
  try {
    res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        provider: state.ai_provider,
        assistant_name: assistantName
      })
    });
  } catch (cause) {
    const error = new Error("NETWORK_ERROR");
    error.code = "NETWORK_ERROR";
    error.cause = cause;
    throw error;
  }

  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    const error = new Error(data.error || "AI_REQUEST_FAILED");
    error.status = res.status;
    error.code = data.code || (
      res.status === 429 ? "AI_RATE_LIMITED" :
      res.status === 504 ? "AI_TIMEOUT" :
      res.status >= 500 ? "AI_PROVIDER_UNAVAILABLE" :
      "AI_REQUEST_REJECTED"
    );
    throw error;
  }
  return data;
}

function getChatErrorCopy(error) {
  const code = error?.code || "";
  const status = Number(error?.status || 0);
  const online = typeof navigator === "undefined" ? true : navigator.onLine;

  if (!online || code === "NETWORK_ERROR" || error?.name === "TypeError") {
    return state.ui_language === "id"
      ? { title: "Koneksi terputus", message: "ELS belum bisa terhubung ke layanan AI. Periksa koneksi internetmu, lalu coba lagi." }
      : { title: "Connection interrupted", message: "ELS couldn't reach the AI service. Check your internet connection, then try again." };
  }
  if (code === "AI_NOT_CONFIGURED" || code === "PROVIDER_NOT_CONFIGURED") {
    return state.ui_language === "id"
      ? { title: "Model AI belum tersedia", message: "Provider yang dipilih belum siap digunakan. Pilih provider lain atau gunakan mode Otomatis." }
      : { title: "AI model unavailable", message: "The selected provider isn't ready. Choose another provider or use Auto mode." };
  }
  if (code === "AI_RATE_LIMITED" || status === 429) {
    return state.ui_language === "id"
      ? { title: "Layanan sedang sibuk", message: "Terlalu banyak permintaan dalam waktu singkat. Tunggu sebentar, lalu coba lagi." }
      : { title: "The service is busy", message: "There are too many requests right now. Wait a moment, then try again." };
  }
  if (code === "AI_TIMEOUT" || status === 504) {
    return state.ui_language === "id"
      ? { title: "Respons terlalu lama", message: "Layanan AI belum merespons. Coba lagi atau pilih provider AI yang lain." }
      : { title: "The response took too long", message: "The AI service hasn't responded yet. Retry or choose another provider." };
  }
  if (code === "MISSION_REVIEW_INVALID") {
    return state.ui_language === "id"
      ? { title: "Data misi belum lengkap", message: "Jawaban roleplay belum terbaca sebagai bagian dari misi. Buka kembali percakapan misi lalu coba lagi." }
      : { title: "Mission data is incomplete", message: "The roleplay answers could not be read as part of this mission. Reopen the mission conversation and try again." };
  }
  if (code === "AI_OUTPUT_INVALID") {
    return state.ui_language === "id"
      ? { title: "Format penilaian AI tidak terbaca", message: "Provider AI mengirim hasil yang tidak dapat dibaca. Coba verifikasi lagi atau gunakan provider lain." }
      : { title: "The AI review format was unreadable", message: "The AI provider returned an unreadable result. Retry or choose another provider." };
  }
  if (code === "AI_SERVER_ERROR") {
    return state.ui_language === "id"
      ? { title: "Penilaian mengalami gangguan", message: "Server gagal memproses penilaian. Coba lagi; bila berulang, periksa log server lokal." }
      : { title: "The review hit a server error", message: "The server could not process the review. Retry; if it repeats, check the local server logs." };
  }
  if (code === "AI_PROVIDER_AUTH" || code === "AI_MODEL_UNAVAILABLE") {
    return state.ui_language === "id"
      ? { title: "Provider AI tidak dapat diakses", message: "Provider atau model ini sedang tidak tersedia. Pilih provider lain atau gunakan mode Otomatis." }
      : { title: "AI provider unavailable", message: "This provider or model can't be reached right now. Choose another provider or use Auto mode." };
  }
  if (code === "AI_REQUEST_REJECTED" || status === 400) {
    return state.ui_language === "id"
      ? { title: "Pesan belum dapat diproses", message: "Coba kirim ulang dengan kalimat yang lebih singkat atau ubah pilihan model AI." }
      : { title: "The message couldn't be processed", message: "Try a shorter message or choose a different AI model." };
  }
  return state.ui_language === "id"
    ? { title: "Ada gangguan sementara", message: "Tutor AI belum bisa membalas saat ini. Coba ulangi, atau ganti provider jika masalah berlanjut." }
    : { title: "A temporary issue occurred", message: "Your AI tutor can't reply right now. Retry, or switch providers if the issue continues." };
}

function appendChatErrorNotice(error, retryMessage, profile = getTutorProfile()) {
  const box = document.getElementById("chat-messages");
  const copy = getChatErrorCopy(error);
  const row = document.createElement("div");
  row.className = "msg msg-ai msg-error";

  const content = document.createElement("div");
  content.className = "msg-content msg-error-content";

  const heading = document.createElement("div");
  heading.className = "msg-ai-header";
  heading.textContent = `${profile.name} • ${copy.title}`;

  const message = document.createElement("p");
  message.textContent = copy.message;

  const actions = document.createElement("div");
  actions.className = "msg-actions";

  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "mini-btn retry-chat-btn";
  retry.textContent = state.ui_language === "id" ? "↻ Coba lagi" : "↻ Try again";
  retry.addEventListener("click", () => handleChatSubmit(retryMessage));

  actions.appendChild(retry);
  content.append(heading, message, actions);
  row.append(createTutorAvatarElement(profile), content);
  box.appendChild(row);
  animateChatMessage(row);
  box.scrollTop = box.scrollHeight;
}

async function handleChatSubmit(messageText) {
  if (state.chat_request_in_progress) return;
  const trimmed = messageText.trim();
  if (!trimmed) return;

  state.chat_request_in_progress = true;
  const profile = { ...getTutorProfile() };
  ensureActiveChatSession(profile);
  const activeRoleplayId = state.roleplay?.id || null;
  const isSpam = checkIsSpam(trimmed);
  const isRetry = state.chat_retry_message === trimmed;
  if (isRetry) document.querySelectorAll("#chat-messages .msg-error").forEach((notice) => notice.remove());
  if (!isRetry) appendUserBubble(trimmed);

  const sendBtn = document.getElementById("btn-send-chat");
  const chatInput = document.getElementById("chat-input");
  const chatForm = document.getElementById("chat-form");
  const quickPills = document.querySelectorAll(".quick-pill");
  sendBtn.disabled = true;
  chatInput.disabled = true;
  quickPills.forEach((pill) => { pill.disabled = true; });
  chatForm.setAttribute("aria-busy", "true");

  // Show instant typing indicator
  const chatBox = document.getElementById("chat-messages");
  const typingEl = document.createElement("div");
  typingEl.className = "msg msg-ai msg-typing";
  const typingContent = document.createElement("div");
  typingContent.className = "msg-content";
  typingContent.textContent = state.ui_language === "id"
    ? `${profile.name} sedang mengetik...`
    : `${profile.name} is typing...`;
  typingEl.append(createTutorAvatarElement(profile), typingContent);
  chatBox.appendChild(typingEl);
  animateChatMessage(typingEl);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    await voiceProvidersReady;
    const mode = state.roleplay ? "roleplay" : "tutor";
    const roleplayContext = state.roleplay
      ? `${state.roleplay.role} — Mission: ${state.roleplay.mission}`
      : "";

    const data = await callChatApi({
      message: trimmed,
      mistake_count: state.mistake_count,
      is_spam: isSpam,
      ui_lang: state.ui_language,
      mode,
      roleplay_context: roleplayContext,
      history: state.chat_history
    }, profile.name);

    // Keep context scoped to this tutor and persist the identity shown on each bubble.
    recordRecentMessage(trimmed);
    state.chat_retry_message = null;
    if (data.is_mistake && !isSpam) state.mistake_count += 1;
    updateMoodUI(data.current_mood || state.active_mood);
    appendAiBubble(data, profile);
    await saveChatTurn(trimmed, data, profile);
    if (activeRoleplayId && state.roleplay?.id === activeRoleplayId) {
      state.roleplay.transcript.push(
        { role: "student", text: trimmed },
        { role: "tutor", text: data.english_reply || "" }
      );
      syncRoleplayBanner();
    }

    if (state.auto_speak && data.english_reply) {
      speakText(data.english_reply, "en-US");
    }
  } catch (err) {
    state.chat_retry_message = trimmed;
    if (!chatInput.value.trim()) chatInput.value = trimmed;
    appendChatErrorNotice(err, trimmed, profile);
  } finally {
    typingEl.remove();
    state.chat_request_in_progress = false;
    sendBtn.disabled = false;
    chatInput.disabled = false;
    quickPills.forEach((pill) => { pill.disabled = false; });
    chatForm.removeAttribute("aria-busy");
    syncRoleplayBanner();
    if (state.chat_retry_message) chatInput.focus();
  }
}

// ---------------------------------------------------------------------------
// 8. LESSONS & ROLEPLAY LOADER
// ---------------------------------------------------------------------------
const LESSON_XP_REWARD = 100;
const QUEST_LEVEL_XP = 200;
const LEARNING_PROGRESS_DOC = "roleplay-track";

function getLearningProgressRef(user = state.auth_user) {
  if (!db || !user) return null;
  return db.collection("users").doc(user.uid).collection("learningProgress").doc(LEARNING_PROGRESS_DOC);
}

function getLearningProgressStorageKey(user = state.auth_user) {
  return user
    ? "els_learning_progress_user_" + user.uid + "_v1"
    : "els_learning_progress_guest_v1";
}

function readLocalLearningProgress(user = state.auth_user) {
  try {
    const raw = JSON.parse(localStorage.getItem(getLearningProgressStorageKey(user)) || "{}");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch (error) {
    console.warn("Could not read learning progress:", error.message);
    return {};
  }
}

function renderLessonsGrid() {
  const grid = document.getElementById("lessons-grid");
  const overview = document.getElementById("quest-overview");
  if (!grid || !overview) return;
  const scenarios = [...state.learning_scenarios].sort((a, b) => Number(a.path_order || 999) - Number(b.path_order || 999));
  const total = scenarios.length;
  if (!total) {
    overview.textContent = "";
    grid.textContent = "";
    return;
  }
  const completed = scenarios.filter((sc) => state.learning_progress[sc.id]?.status === "completed").length;
  const totalXp = completed * LESSON_XP_REWARD;
  const level = Math.floor(totalXp / QUEST_LEVEL_XP) + 1;
  const levelXp = totalXp % QUEST_LEVEL_XP;
  const overallProgress = total
    ? Math.round(scenarios.reduce((sum, sc) => {
      const record = state.learning_progress[sc.id] || {};
      return sum + (record.status === "completed" ? 100 : Math.min(99, Number(record.best_score) || 0));
    }, 0) / total)
    : 0;
  const isId = state.ui_language === "id";

  overview.textContent = "";
  const overviewTop = document.createElement("div");
  overviewTop.className = "quest-overview-top";
  const overviewCopy = document.createElement("div");
  overviewCopy.className = "quest-overview-copy";
  const eyebrow = document.createElement("span");
  eyebrow.className = "quest-eyebrow";
  eyebrow.textContent = "LEARNING CAMPAIGN";
  const heading = document.createElement("h3");
  heading.textContent = "English Learning Journey";
  const description = document.createElement("p");
  description.textContent = isId
    ? "Selesaikan misi satu per satu, kumpulkan XP, dan buka chapter berikutnya."
    : "Complete missions, collect XP, and unlock the next chapter.";
  overviewCopy.append(eyebrow, heading, description);
  const levelCard = document.createElement("div");
  levelCard.className = "quest-level-card";
  const levelLabel = document.createElement("span");
  levelLabel.textContent = "PLAYER LEVEL";
  const levelValue = document.createElement("strong");
  levelValue.textContent = "LVL " + level;
  const xpValue = document.createElement("span");
  xpValue.textContent = totalXp + " XP";
  levelCard.append(levelLabel, levelValue, xpValue);
  overviewTop.append(overviewCopy, levelCard);

  const overviewBottom = document.createElement("div");
  overviewBottom.className = "quest-overview-bottom";
  const progressCopy = document.createElement("div");
  progressCopy.className = "quest-progress-copy";
  const progressLabel = document.createElement("strong");
  progressLabel.textContent = isId ? "Progress perjalanan" : "Campaign progress";
  const progressValue = document.createElement("span");
  progressValue.textContent = completed + "/" + total + " " + (isId ? "misi selesai" : "missions completed");
  progressCopy.append(progressLabel, progressValue);
  const progressTrack = document.createElement("div");
  progressTrack.className = "quest-progress-track";
  const progressFill = document.createElement("span");
  progressFill.style.width = overallProgress + "%";
  progressTrack.appendChild(progressFill);
  const progressMeta = document.createElement("div");
  progressMeta.className = "quest-progress-meta";
  const progressPercentage = document.createElement("span");
  progressPercentage.textContent = overallProgress + "%";
  const nextLevel = document.createElement("span");
  nextLevel.textContent = levelXp + "/" + QUEST_LEVEL_XP + " XP " + (isId ? "menuju level berikutnya" : "to next level");
  progressMeta.append(progressPercentage, nextLevel);
  overviewBottom.append(progressCopy, progressTrack, progressMeta);
  const syncStatus = document.createElement("p");
  syncStatus.className = "quest-sync-status";
  syncStatus.textContent = state.learning_progress_source === "cloud"
    ? (isId ? "Progress tersinkron ke akun Firebase." : "Progress synced to your Firebase account.")
    : state.learning_progress_source === "syncing"
      ? (isId ? "Memuat progress akun..." : "Loading account progress...")
      : (isId ? "Progress tersimpan di browser ini. Masuk untuk sinkronisasi akun." : "Progress is saved in this browser. Sign in to sync across devices.");
  overview.append(overviewTop, overviewBottom, syncStatus);

  grid.textContent = "";
  scenarios.forEach((sc, index) => {
    const record = state.learning_progress[sc.id] || {};
    const isCompleted = record.status === "completed";
    const isUnlocked = index === 0 || state.learning_progress[scenarios[index - 1].id]?.status === "completed";
    const score = isCompleted ? 100 : Math.max(0, Math.min(99, Number(record.best_score) || 0));
    const statusKey = isCompleted ? "completed" : (record.status === "almost" ? "almost" : (isUnlocked ? (record.attempts ? "in-progress" : "available") : "locked"));
    const card = document.createElement("article");
    card.className = "lesson-card quest-card quest-" + statusKey;

    const top = document.createElement("div");
    top.className = "lesson-top quest-card-top";
    const icon = document.createElement("span");
    icon.className = "lesson-icon quest-card-icon";
    icon.textContent = sc.icon || "🎯";
    icon.setAttribute("aria-hidden", "true");
    const tags = document.createElement("div");
    tags.className = "quest-card-tags";
    const levelTag = document.createElement("span");
    levelTag.className = "level-tag";
    levelTag.textContent = sc.level;
    const statusTag = document.createElement("span");
    statusTag.className = "quest-status-tag " + statusKey;
    statusTag.textContent = isCompleted
      ? (isId ? "SELESAI" : "COMPLETED")
      : statusKey === "almost"
        ? (isId ? "HAMPIR" : "ALMOST")
        : statusKey === "in-progress"
          ? (isId ? "LANJUTKAN" : "IN PROGRESS")
          : statusKey === "locked"
            ? (isId ? "TERKUNCI" : "LOCKED")
            : (isId ? "TERBUKA" : "AVAILABLE");
    tags.append(levelTag, statusTag);
    top.append(icon, tags);

    const stage = document.createElement("span");
    stage.className = "quest-stage";
    stage.textContent = (isId ? "BAB " : "CHAPTER ") + String(index + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = isId ? sc.title_id : sc.title_en;
    const desc = document.createElement("p");
    desc.className = "quest-description";
    desc.textContent = isId ? sc.desc_id : sc.desc_en;
    const missionLabel = document.createElement("span");
    missionLabel.className = "quest-mission-label";
    missionLabel.textContent = isId ? "OBJEKTIF MISI" : "MISSION OBJECTIVE";
    const mission = document.createElement("p");
    mission.className = "quest-mission";
    mission.textContent = isId ? sc.mission_id : sc.mission_en;

    const vocabUl = document.createElement("ul");
    vocabUl.className = "vocab-list";
    (sc.vocabulary || []).slice(0, 3).forEach((v) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = v.word;
      li.append(strong, document.createTextNode(" — " + v.meaning_id));
      vocabUl.appendChild(li);
    });

    const progressHeader = document.createElement("div");
    progressHeader.className = "quest-card-progress-header";
    const progressTitle = document.createElement("span");
    progressTitle.textContent = isId ? "Progress misi" : "Mission progress";
    const progressScore = document.createElement("strong");
    progressScore.textContent = score + "%";
    progressHeader.append(progressTitle, progressScore);
    const cardProgress = document.createElement("div");
    cardProgress.className = "quest-card-progress-track";
    const cardProgressFill = document.createElement("span");
    cardProgressFill.style.width = score + "%";
    cardProgress.appendChild(cardProgressFill);
    const attempts = document.createElement("p");
    attempts.className = "quest-attempts";
    attempts.textContent = (record.attempts || 0) + " " + (isId ? "percobaan" : "attempts") + " · " + LESSON_XP_REWARD + " XP";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn-primary quest-start-button";
    button.disabled = !isUnlocked;
    button.textContent = !isUnlocked
      ? (isId ? "🔒 Selesaikan chapter sebelumnya" : "🔒 Complete previous chapter")
      : isCompleted
        ? (isId ? "Ulangi Misi" : "Replay Mission")
        : record.attempts
          ? (isId ? "Lanjutkan Misi" : "Continue Mission")
          : (isId ? "Mulai Misi" : "Start Mission");
    button.addEventListener("click", () => startRoleplay(sc));
    card.append(top, stage, title, desc, missionLabel, mission, vocabUl, progressHeader, cardProgress, attempts, button);
    if (!isUnlocked) {
      const lockNote = document.createElement("p");
      lockNote.className = "quest-lock-note";
      lockNote.textContent = isId
        ? "Selesaikan misi chapter sebelumnya dengan skor minimal 80 untuk membuka materi ini."
        : "Complete the previous chapter with a score of at least 80 to unlock this material.";
      card.appendChild(lockNote);
    }
    grid.appendChild(card);
  });
}

async function loadLearningProgressForUser(user) {
  const generation = ++state.learning_progress_load_generation;
  state.learning_progress = {};
  state.learning_progress_source = user && db ? "syncing" : "local";
  renderLessonsGrid();
  const ref = getLearningProgressRef(user);
  if (!ref) {
    state.learning_progress = readLocalLearningProgress(user);
    renderLessonsGrid();
    return;
  }
  try {
    const snapshot = await ref.get();
    if (generation !== state.learning_progress_load_generation) return;
    const data = snapshot.exists ? snapshot.data() : {};
    const localProgress = readLocalLearningProgress(user);
    state.learning_progress = data.lessons && typeof data.lessons === "object"
      ? data.lessons
      : localProgress;
    state.learning_progress_source = "cloud";
    if (!snapshot.exists && Object.keys(localProgress).length) {
      await ref.set({ lessons: localProgress, updated_at: Date.now() }, { merge: true });
    }
    try {
      localStorage.setItem(getLearningProgressStorageKey(user), JSON.stringify(state.learning_progress));
    } catch (error) {
      console.warn("Could not cache cloud learning progress:", error.message);
    }
  } catch (error) {
    if (generation !== state.learning_progress_load_generation) return;
    console.warn("Could not load cloud learning progress:", error.message);
    state.learning_progress = readLocalLearningProgress(user);
    state.learning_progress_source = "local";
  }
  renderLessonsGrid();
}

async function saveLearningProgress() {
  const payload = JSON.stringify(state.learning_progress);
  try {
    localStorage.setItem(getLearningProgressStorageKey(), payload);
  } catch (error) {
    console.warn("Could not cache learning progress:", error.message);
  }
  const ref = getLearningProgressRef();
  if (ref) {
    try {
      await ref.set({ lessons: state.learning_progress, updated_at: Date.now() }, { merge: true });
      state.learning_progress_source = "cloud";
    } catch (error) {
      console.warn("Could not sync learning progress:", error.message);
      state.learning_progress_source = "local";
    }
  } else {
    state.learning_progress_source = "local";
  }
  renderLessonsGrid();
}

async function recordLessonReview(lessonId, review) {
  const previous = state.learning_progress[lessonId] || {};
  const bestScore = Math.max(Number(previous.best_score) || 0, review.score);
  const status = previous.status === "completed" || bestScore >= 80
    ? "completed"
    : (bestScore >= 60 ? "almost" : "in_progress");
  const newlyCompleted = status === "completed" && previous.status !== "completed";
  const updated = {
    status,
    best_score: bestScore,
    last_score: review.score,
    attempts: (Number(previous.attempts) || 0) + 1,
    completed_at: status === "completed" ? (previous.completed_at || Date.now()) : null,
    last_review_at: Date.now(),
    xp_earned: (Number(previous.xp_earned) || 0) + (newlyCompleted ? LESSON_XP_REWARD : 0)
  };
  state.learning_progress = { ...state.learning_progress, [lessonId]: updated };
  await saveLearningProgress();
  return { ...updated, newly_completed: newlyCompleted, xp_gained: newlyCompleted ? LESSON_XP_REWARD : 0 };
}

function renderMissionReviewResult(review, savedProgress) {
  const panel = document.getElementById("mission-review-result");
  if (!panel) return;
  panel.textContent = "";
  panel.hidden = false;
  const isId = state.ui_language === "id";
  const heading = document.createElement("div");
  heading.className = "mission-review-heading";
  const verdict = document.createElement("strong");
  verdict.textContent = review.status === "completed"
    ? (isId ? "MISI SELESAI" : "MISSION COMPLETED")
    : review.status === "almost"
      ? (isId ? "HAMPIR BERHASIL" : "ALMOST THERE")
      : (isId ? "LANJUT LATIHAN" : "KEEP PRACTICING");
  const score = document.createElement("span");
  score.className = "mission-review-score";
  score.textContent = review.score + "/100";
  heading.append(verdict, score);
  const feedback = document.createElement("p");
  feedback.className = "mission-review-feedback";
  feedback.textContent = review.feedback || (isId ? "AI belum memberikan catatan." : "The AI did not return feedback.");
  panel.append(heading, feedback);

  const addFeedbackList = (labelText, items, className) => {
    if (!Array.isArray(items) || !items.length) return;
    const group = document.createElement("div");
    group.className = "mission-review-list " + className;
    const label = document.createElement("strong");
    label.textContent = labelText;
    const list = document.createElement("ul");
    items.slice(0, 3).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    group.append(label, list);
    panel.appendChild(group);
  };
  addFeedbackList(isId ? "Yang sudah bagus" : "What went well", review.strengths, "is-strength");
  addFeedbackList(isId ? "Yang perlu ditingkatkan" : "What to improve", review.improvements, "is-improvement");
  if (review.next_step) {
    const next = document.createElement("p");
    next.className = "mission-review-next";
    next.textContent = (isId ? "Langkah berikutnya: " : "Next step: ") + review.next_step;
    panel.appendChild(next);
  }
  if (savedProgress?.xp_gained) {
    const reward = document.createElement("p");
    reward.className = "mission-xp-reward";
    reward.textContent = "+" + savedProgress.xp_gained + " XP " + (isId ? "diperoleh!" : "earned!");
    panel.appendChild(reward);
  }
  const note = document.createElement("p");
  note.className = "mission-review-unlock-note";
  note.textContent = review.status === "completed"
    ? (isId ? "Chapter berikutnya sekarang terbuka. Kamu juga bisa mengulang misi ini." : "The next chapter is now unlocked. You can also replay this mission.")
    : review.status === "almost"
      ? (isId ? "Materi berikutnya masih terkunci. Perbaiki beberapa bagian lalu verifikasi lagi." : "The next chapter is still locked. Improve a few areas and verify again.")
      : (isId ? "Materi berikutnya masih terkunci. Coba lagi dengan memenuhi objective misi." : "The next chapter is still locked. Try again and cover the mission objective.");
  panel.appendChild(note);
}

function syncRoleplayBanner() {
  const banner = document.getElementById("roleplay-banner");
  if (!banner) return;
  const verifyButton = document.getElementById("btn-complete-roleplay");
  const exitButton = document.getElementById("btn-exit-roleplay");
  const progressLabel = document.getElementById("mission-quiz-progress");
  const chatForm = document.getElementById("chat-form");
  const quickPrompts = document.querySelector(".chat-quick-prompts");
  const quizMode = Boolean(state.roleplay?.quiz_mode);

  if (chatForm) chatForm.hidden = quizMode;
  if (quickPrompts) quickPrompts.hidden = quizMode;

  if (!state.roleplay) {
    banner.hidden = true;
    if (progressLabel) {
      progressLabel.hidden = true;
      progressLabel.textContent = "";
    }
    const result = document.getElementById("mission-review-result");
    if (result) {
      result.hidden = true;
      result.textContent = "";
    }
    return;
  }
  banner.hidden = false;
  document.getElementById("roleplay-banner-title").textContent = (state.roleplay.icon || "🎯") + " " + state.roleplay.title;
  document.getElementById("roleplay-banner-mission").textContent =
    (state.ui_language === "id" ? "MISI: " : "MISSION: ") + state.roleplay.mission;

  if (progressLabel) {
    progressLabel.hidden = !quizMode;
    if (quizMode) {
      const total = Number(state.roleplay.total_questions || 5);
      const answered = state.roleplay.quiz_answers?.length || 0;
      progressLabel.textContent = state.roleplay.quiz_complete
        ? (state.ui_language === "id" ? "Percobaan selesai" : "Attempt complete")
        : (state.ui_language === "id" ? "Pertanyaan " : "Question ") + Math.min(answered + 1, total) + " / " + total;
    }
  }
  if (verifyButton) {
    verifyButton.hidden = quizMode;
    const studentTurns = (state.roleplay.transcript || []).filter((item) => item.role === "student" && item.text);
    verifyButton.disabled = studentTurns.length === 0 || state.mission_review_in_progress || state.chat_request_in_progress;
    verifyButton.textContent = state.mission_review_in_progress
      ? (state.ui_language === "id" ? "Menilai..." : "Reviewing...")
      : (state.ui_language === "id" ? "Verifikasi Misi" : "Verify Mission");
  }
  if (exitButton) exitButton.disabled = state.mission_review_in_progress || state.chat_request_in_progress || state.mission_quiz_loading;
}

async function verifyRoleplayMission() {
  const roleplay = state.roleplay;
  if (!roleplay || state.mission_review_in_progress || state.chat_request_in_progress) return;
  const transcript = (roleplay.transcript || []).filter((item) => item.text);
  if (!transcript.some((item) => item.role === "student")) return;

  state.mission_review_in_progress = true;
  const chatInput = document.getElementById("chat-input");
  const sendButton = document.getElementById("btn-send-chat");
  const micButton = document.getElementById("btn-mic-chat");
  const quickPrompts = document.querySelectorAll(".quick-pill");
  if (chatInput) chatInput.disabled = true;
  if (sendButton) sendButton.disabled = true;
  if (micButton) micButton.disabled = true;
  quickPrompts.forEach((button) => { button.disabled = true; });
  syncRoleplayBanner();
  const panel = document.getElementById("mission-review-result");
  if (panel) {
    panel.hidden = false;
    panel.textContent = state.ui_language === "id"
      ? "AI sedang meninjau percakapan dan objective misi..."
      : "AI is reviewing the conversation against the mission objective...";
  }

  try {
    const data = await callChatApi({
      mode: "mission_review",
      ui_lang: state.ui_language,
      mission_id: roleplay.id,
      transcript
    }, getTutorProfile().name);
    const score = Math.max(0, Math.min(100, Math.round(Number(data.mission_score) || 0)));
    const review = {
      score,
      status: score >= 80 ? "completed" : (score >= 60 ? "almost" : "in_progress"),
      feedback: String(data.mission_feedback || ""),
      strengths: Array.isArray(data.mission_strengths) ? data.mission_strengths.map((item) => String(item)) : [],
      improvements: Array.isArray(data.mission_improvements) ? data.mission_improvements.map((item) => String(item)) : [],
      next_step: String(data.mission_next_step || "")
    };
    roleplay.last_review = review;
    const savedProgress = await recordLessonReview(roleplay.id, review);
    review.status = savedProgress.status;
    renderMissionReviewResult(review, savedProgress);
  } catch (error) {
    if (panel) {
      const copy = getChatErrorCopy(error);
      panel.hidden = false;
      panel.textContent = copy.title + " — " + copy.message;
    }
    console.warn("Mission review failed:", {
      code: error?.code || "UNKNOWN",
      status: error?.status || 0,
      message: error?.message || String(error)
    });
  } finally {
    state.mission_review_in_progress = false;
    if (chatInput) chatInput.disabled = false;
    if (sendButton) sendButton.disabled = false;
    if (micButton) micButton.disabled = false;
    quickPrompts.forEach((button) => { button.disabled = false; });
    syncRoleplayBanner();
  }
}

async function requestMissionQuiz(payload) {
  let response;
  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (cause) {
    const error = new Error("NETWORK_ERROR");
    error.code = "NETWORK_ERROR";
    error.cause = cause;
    throw error;
  }
  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }
  if (!response.ok) {
    const error = new Error(data.error || "MISSION_QUIZ_FAILED");
    error.status = response.status;
    error.code = data.code || "MISSION_QUIZ_FAILED";
    throw error;
  }
  return data;
}

function appendMissionQuizQuestion(question) {
  document.getElementById("panel-tutor")?.classList.add("chat-started");
  const box = document.getElementById("chat-messages");
  const profile = getTutorProfileById(state.current_chat_session?.tutor_id || getTutorProfile().id);
  const row = document.createElement("div");
  row.className = "msg msg-ai msg-mission-question";
  row.dataset.questionIndex = String(question.question_index);

  const content = document.createElement("div");
  content.className = "msg-content mission-question-content";
  const header = document.createElement("div");
  header.className = "msg-ai-header";
  header.textContent = profile.name + " • " + (state.ui_language === "id" ? "PERTANYAAN MISI" : "MISSION QUESTION");

  const meta = document.createElement("div");
  meta.className = "mission-question-meta";
  meta.textContent = (state.ui_language === "id" ? "SOAL " : "QUESTION ") + question.question_number + " / " + question.total_questions;

  const prompt = document.createElement("p");
  prompt.className = "mission-question-prompt";
  prompt.textContent = question.prompt_en || "";

  const translation = document.createElement("p");
  translation.className = "mission-question-translation";
  translation.textContent = question.prompt_id || "";

  const instruction = document.createElement("p");
  instruction.className = "mission-question-instruction";
  instruction.textContent = state.ui_language === "id"
    ? "Pilih jawaban bahasa Inggris yang paling tepat."
    : "Choose the most natural English response.";

  const choices = document.createElement("div");
  choices.className = "mission-choice-grid";
  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mission-choice";
    button.dataset.optionId = option.id;
    const letter = document.createElement("span");
    letter.className = "mission-choice-letter";
    letter.textContent = option.id;
    const copy = document.createElement("span");
    copy.className = "mission-choice-copy";
    const english = document.createElement("span");
    english.className = "mission-choice-text";
    english.textContent = option.text;
    copy.appendChild(english);
    if (state.ui_language === "id" && option.translation_id) {
      const idText = document.createElement("span");
      idText.className = "mission-choice-translation";
      idText.textContent = option.translation_id;
      copy.appendChild(idText);
    }
    const arrow = document.createElement("span");
    arrow.className = "mission-choice-arrow";
    arrow.textContent = "↗";
    button.append(letter, copy, arrow);
    button.addEventListener("click", () => selectMissionQuizAnswer(question, option, choices, button));
    choices.appendChild(button);
  });

  const status = document.createElement("p");
  status.className = "mission-quiz-inline-status";
  status.hidden = true;
  content.append(header, meta, prompt, translation, instruction, choices, status);
  row.append(createTutorAvatarElement(profile), content);
  box.appendChild(row);
  animateChatMessage(row);
  box.scrollTop = box.scrollHeight;
}

function appendMissionQuizContinue(questionNumber, totalQuestions) {
  const box = document.getElementById("chat-messages");
  const row = document.createElement("div");
  row.className = "mission-quiz-continue";
  const label = document.createElement("span");
  label.textContent = questionNumber >= totalQuestions
    ? (state.ui_language === "id" ? "Semua pertanyaan sudah dijawab." : "You've answered every question.")
    : (state.ui_language === "id" ? "Pertanyaan " + questionNumber + " dari " + totalQuestions + " selesai." : "Question " + questionNumber + " of " + totalQuestions + " complete.");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn-primary mission-quiz-next-button";
  button.textContent = questionNumber >= totalQuestions
    ? (state.ui_language === "id" ? "Lihat hasil misi" : "View mission results")
    : (state.ui_language === "id" ? "Pertanyaan berikutnya" : "Next question");
  button.addEventListener("click", () => {
    if (questionNumber >= totalQuestions) finishMissionQuiz();
    else loadMissionQuizQuestion(questionNumber);
  });
  row.append(label, button);
  box.appendChild(row);
  animateChatMessage(row);
  box.scrollTop = box.scrollHeight;
}

async function loadMissionQuizQuestion(questionIndex) {
  const roleplay = state.roleplay;
  if (!roleplay?.quiz_mode || roleplay.quiz_complete || state.mission_quiz_loading) return;
  document.getElementById("panel-tutor")?.classList.add("chat-started");
  state.mission_quiz_loading = true;
  syncRoleplayBanner();
  const loading = document.createElement("div");
  loading.className = "mission-quiz-loading";
  loading.textContent = state.ui_language === "id" ? "Menyiapkan pertanyaan..." : "Preparing your next question...";
  document.getElementById("chat-messages")?.appendChild(loading);
  try {
    const question = await requestMissionQuiz({
      mode: "mission_quiz",
      action: "question",
      mission_id: roleplay.id,
      question_index: questionIndex,
      ui_lang: state.ui_language
    });
    if (state.roleplay?.id !== roleplay.id || !state.roleplay.quiz_mode) return;
    state.roleplay.quiz_index = questionIndex;
    state.roleplay.total_questions = question.total_questions;
    state.roleplay.current_question = question;
    if (state.current_chat_session) {
      const session = state.current_chat_session;
      const alreadySaved = session.messages.some((message) =>
        message.role === "model" &&
        message.provider === "mission-quiz-question" &&
        Number(message.quiz_question_index) === questionIndex
      );
      if (!alreadySaved) {
        const profile = getTutorProfileById(session.tutor_id || getTutorProfile().id);
        const now = Date.now();
        const quizPrompt = {
          role: "model",
          text: question.prompt_en,
          english_reply: question.prompt_en,
          indo_translation: question.prompt_id || "",
          grammar_tip_id: "",
          sequence: session.messages.length,
          created_at: now,
          tutor_id: profile.id,
          tutor_name: profile.name,
          tutor_avatar: profile.avatar,
          mood: "chill",
          provider: "mission-quiz-question",
          quiz_question_index: questionIndex
        };
        session.messages.push(quizPrompt);
        session.lesson_quiz_index = questionIndex;
        session.lesson_quiz_answers = state.roleplay.quiz_answers;
        session.updated_at = now;
        session.message_count = session.messages.length;
        void queueChatPersistence(session, [quizPrompt]);
      }
    }
    appendMissionQuizQuestion(question);
    if (state.auto_speak && question.prompt_en) speakText(question.prompt_en, "en-US");
    syncRoleplayBanner();
  } catch (error) {
    const chatBox = document.getElementById("chat-messages");
    chatBox?.querySelectorAll('.mission-quiz-error[data-question-index="' + questionIndex + '"]').forEach((notice) => notice.remove());
    const errorRow = document.createElement("div");
    errorRow.className = "mission-quiz-error";
    errorRow.dataset.questionIndex = String(questionIndex);
    const message = document.createElement("p");
    const diagnostic = [
      error?.code || error?.message || "UNKNOWN_ERROR",
      error?.status ? "HTTP " + error.status : ""
    ].filter(Boolean).join(" • ");
    message.textContent = state.ui_language === "id"
      ? "Pertanyaan belum bisa dimuat. Coba lagi.\nKode: " + diagnostic
      : "The question could not be loaded. Please retry.\nCode: " + diagnostic;
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "btn-secondary btn-sm";
    retry.textContent = state.ui_language === "id" ? "Coba lagi" : "Retry";
    retry.addEventListener("click", () => {
      if (state.mission_quiz_loading) return;
      retry.disabled = true;
      retry.textContent = state.ui_language === "id" ? "Memuat..." : "Loading...";
      void loadMissionQuizQuestion(questionIndex);
    });
    errorRow.append(message, retry);
    chatBox?.appendChild(errorRow);
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
    console.warn("Mission quiz question failed:", { code: error?.code, status: error?.status, message: error?.message });
  } finally {
    loading.remove();
    state.mission_quiz_loading = false;
    syncRoleplayBanner();
  }
}

async function selectMissionQuizAnswer(question, option, choiceContainer, selectedButton) {
  const roleplay = state.roleplay;
  if (!roleplay?.quiz_mode || state.mission_quiz_loading || roleplay.quiz_answers.some((answer) => answer.question_index === question.question_index)) return;
  state.mission_quiz_loading = true;
  choiceContainer.querySelectorAll("button").forEach((button) => { button.disabled = true; });
  selectedButton.classList.add("is-selected");
  syncRoleplayBanner();

  try {
    const result = await requestMissionQuiz({
      mode: "mission_quiz",
      action: "answer",
      mission_id: roleplay.id,
      question_index: question.question_index,
      selected_option: option.id,
      ui_lang: state.ui_language
    });
    if (state.roleplay?.id !== roleplay.id) return;
    const inlineStatus = choiceContainer.parentElement.querySelector(".mission-quiz-inline-status");
    if (inlineStatus) {
      inlineStatus.hidden = true;
      inlineStatus.textContent = "";
    }
    choiceContainer.classList.add("has-result");

    const profile = getTutorProfileById(state.current_chat_session?.tutor_id || getTutorProfile().id);
    const answer = {
      question_index: question.question_index,
      selected_option: option.id,
      selected_text: option.text,
      is_correct: result.is_correct,
      correct_option: result.correct_option,
      correct_text: result.correct_text,
      target_phrase: result.target_phrase,
      target_phrase_id: result.target_phrase_id
    };
    roleplay.quiz_answers.push(answer);
    roleplay.quiz_index = question.question_index + 1;
    roleplay.current_question = null;
    roleplay.transcript.push(
      { role: "student", text: option.text },
      { role: "tutor", text: result.feedback_en }
    );
    selectedButton.classList.add(result.is_correct ? "is-correct" : "is-incorrect");
    const correctButton = choiceContainer.querySelector('[data-option-id="' + result.correct_option + '"]');
    if (correctButton) correctButton.classList.add("is-answer");

    appendUserBubble(option.id + ". " + option.text);
    appendAiBubble({
      english_reply: result.feedback_en,
      indo_translation: result.feedback_id,
      grammar_tip_id: "💡 " + result.target_phrase + " — " + result.target_phrase_id,
      current_mood: "chill"
    }, profile, { showTranslation: state.ui_language === "id" });

    const session = state.current_chat_session;
    if (session) {
      const now = Date.now();
      const sequence = session.messages.length;
      const userMessage = {
        role: "user", text: option.id + ". " + option.text, sequence,
        created_at: now, tutor_id: profile.id, tutor_name: profile.name, tutor_avatar: profile.avatar
      };
      const assistantMessage = {
        role: "model", text: result.feedback_en, english_reply: result.feedback_en,
        indo_translation: result.feedback_id, grammar_tip_id: "💡 " + result.target_phrase + " — " + result.target_phrase_id,
        sequence: sequence + 1, created_at: now + 1,
        tutor_id: profile.id, tutor_name: profile.name, tutor_avatar: profile.avatar,
        mood: "chill", provider: "mission-quiz"
      };
      session.messages.push(userMessage, assistantMessage);
      session.title = session.lesson_title || session.title;
      session.preview = result.feedback_en.slice(0, 100);
      session.updated_at = now + 1;
      session.message_count = session.messages.length;
      session.lesson_quiz_index = roleplay.quiz_index;
      session.lesson_quiz_answers = roleplay.quiz_answers;
      void queueChatPersistence(session, [userMessage, assistantMessage]);
    }

    const correctCount = roleplay.quiz_answers.filter((item) => item.is_correct).length;
    const progress = document.createElement("p");
    progress.className = "mission-quiz-answer-progress";
    progress.textContent = state.ui_language === "id"
      ? "Skor sementara: " + correctCount + "/" + question.total_questions + " jawaban benar"
      : "Current score: " + correctCount + "/" + question.total_questions + " correct";
    document.getElementById("chat-messages")?.appendChild(progress);
    appendMissionQuizContinue(roleplay.quiz_index, question.total_questions);
    if (state.auto_speak) speakText(result.feedback_en, "en-US");
    syncRoleplayBanner();
  } catch (error) {
    selectedButton.classList.remove("is-selected");
    choiceContainer.querySelectorAll("button").forEach((button) => { button.disabled = false; });
    const status = choiceContainer.parentElement.querySelector(".mission-quiz-inline-status");
    if (status) {
      status.hidden = false;
      status.textContent = state.ui_language === "id"
        ? "Jawaban belum berhasil diperiksa. Pilih lagi untuk mencoba."
        : "Your answer could not be checked. Select it again to retry.";
    }
    console.warn("Mission quiz answer failed:", { code: error?.code, status: error?.status, message: error?.message });
  } finally {
    state.mission_quiz_loading = false;
    syncRoleplayBanner();
  }
}

async function finishMissionQuiz() {
  const roleplay = state.roleplay;
  if (!roleplay?.quiz_mode || roleplay.quiz_complete || state.mission_quiz_loading) return;
  state.mission_quiz_loading = true;
  syncRoleplayBanner();
  try {
    const total = Number(roleplay.total_questions || 5);
    const correct = roleplay.quiz_answers.filter((answer) => answer.is_correct).length;
    const score = Math.round((correct / total) * 100);
    const status = score >= 80 ? "completed" : (score >= 60 ? "almost" : "in_progress");
    const review = {
      score,
      status,
      feedback: state.ui_language === "id"
        ? "Kamu menjawab " + correct + " dari " + total + " pertanyaan dengan benar. Setiap pilihan diperiksa berdasarkan konteks dan penggunaan frasa."
        : "You answered " + correct + " out of " + total + " questions correctly. Every choice was checked against the context and natural phrase usage.",
      strengths: [state.ui_language === "id" ? correct + "/" + total + " jawaban benar." : correct + "/" + total + " answers correct."],
      improvements: roleplay.quiz_answers.filter((answer) => !answer.is_correct).slice(0, 3).map((answer) =>
        answer.target_phrase + " — " + answer.target_phrase_id
      ),
      next_step: status === "completed"
        ? (state.ui_language === "id" ? "Lanjutkan ke chapter berikutnya." : "Continue to the next chapter.")
        : (state.ui_language === "id" ? "Ulangi misi dan perhatikan frasa yang ditampilkan pada pembahasan." : "Replay the mission and review the phrases shown in the explanations.")
    };
    const savedProgress = await recordLessonReview(roleplay.id, review);
    review.status = savedProgress.status;
    roleplay.quiz_complete = true;
    roleplay.last_review = review;
    if (state.current_chat_session) {
      state.current_chat_session.lesson_quiz_complete = true;
      state.current_chat_session.lesson_quiz_result = review;
      state.current_chat_session.lesson_quiz_index = total;
      state.current_chat_session.lesson_quiz_answers = roleplay.quiz_answers;
      void queueChatPersistence(state.current_chat_session, []);
    }
    renderMissionReviewResult(review, savedProgress);
    appendAiBubble({
      english_reply: savedProgress.status === "completed"
        ? (state.ui_language === "id" ? "Misi selesai! Bagus sekali. Chapter berikutnya sudah terbuka." : "Mission complete! Great work. Your next chapter is now unlocked.")
        : (state.ui_language === "id" ? "Misi selesai. Lihat pembahasanmu, lalu coba lagi untuk membuka chapter berikutnya." : "Mission finished. Review your feedback, then try again to unlock the next chapter."),
      indo_translation: review.feedback,
      grammar_tip_id: "",
      current_mood: "chill"
    }, getTutorProfileById(state.current_chat_session?.tutor_id || getTutorProfile().id));
    document.getElementById("mission-review-result")?.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (error) {
    const panel = document.getElementById("mission-review-result");
    if (panel) {
      panel.hidden = false;
      panel.textContent = state.ui_language === "id"
        ? "Hasil misi belum berhasil disimpan. Progress tetap bisa dicoba lagi."
        : "The mission result could not be saved. You can retry the mission.";
    }
    console.warn("Mission quiz completion failed:", { code: error?.code, message: error?.message });
  } finally {
    state.mission_quiz_loading = false;
    syncRoleplayBanner();
  }
}

async function loadLessons() {
  try {
    const res = await fetch("data/lessons.json", { cache: "no-store" });
    const json = await res.json();
    state.learning_scenarios = Array.isArray(json.scenarios) ? json.scenarios : [];
    renderLessonsGrid();
  } catch (err) {
    const grid = document.getElementById("lessons-grid");
    if (grid) grid.textContent = "Failed to load lessons.";
    console.warn("Could not load lessons:", err.message);
  }
}

async function startRoleplay(sc) {
  if (state.chat_request_in_progress || state.mission_review_in_progress || state.mission_quiz_loading) return;
  const orderedScenarios = [...state.learning_scenarios].sort((a, b) => Number(a.path_order || 999) - Number(b.path_order || 999));
  const index = orderedScenarios.findIndex((item) => item.id === sc.id);
  if (index < 0) return;
  const unlocked = index === 0 || state.learning_progress[orderedScenarios[index - 1]?.id]?.status === "completed";
  if (!unlocked) return;

  switchTab("tutor");
  const profile = { ...getTutorProfile() };
  const session = createChatSession(profile);
  const title = state.ui_language === "id" ? sc.title_id : sc.title_en;
  const mission = state.ui_language === "id" ? sc.mission_id : sc.mission_en;
  session.title = title;
  session.preview = state.ui_language === "id" ? "Misi pilihan ganda" : "Multiple-choice quest";
  session.lesson_id = sc.id;
  session.lesson_title = title;
  session.lesson_mission = mission;
  session.lesson_role = sc.role_en;
  session.lesson_starter_prompt = sc.starter_prompt;
  session.lesson_quiz_mode = true;
  session.lesson_quiz_index = 0;
  session.lesson_quiz_answers = [];
  session.lesson_quiz_complete = false;
  session.lesson_quiz_result = null;
  state.roleplay = {
    id: sc.id,
    title,
    mission,
    role: sc.role_en,
    icon: sc.icon,
    starter_prompt: sc.starter_prompt,
    quiz_mode: true,
    quiz_index: 0,
    quiz_answers: [],
    quiz_complete: false,
    total_questions: 5,
    current_question: null,
    transcript: []
  };
  const resultPanel = document.getElementById("mission-review-result");
  if (resultPanel) {
    resultPanel.hidden = true;
    resultPanel.textContent = "";
  }
  syncRoleplayBanner();
  openGuide("lessons", {
    text: state.ui_language === "id"
      ? "Pilih jawaban A, B, C, atau D yang paling alami untuk setiap situasi. Baca pembahasan setelah memilih."
      : "Choose A, B, C, or D for each situation. Review the explanation after every answer."
  });
  void queueChatPersistence(session, []);
  await loadMissionQuizQuestion(0);
}

// ---------------------------------------------------------------------------
// 9. V1-V2-V3 LAB
// ---------------------------------------------------------------------------
async function loadVerbs() {
  try {
    const res = await fetch("data/verbs.json");
    const json = await res.json();
    state.verbs = json.verbs || [];
    renderVerbsTable();
  } catch {
    console.warn("Could not load verbs.json");
  }
}

function renderVerbsTable() {
  const tbody = document.getElementById("verb-table-body");
  tbody.textContent = "";
  const query = normalizeText(document.getElementById("verb-search").value);

  const filtered = state.verbs.filter((v) => {
    if (state.verb_filter !== "all" && v.type !== state.verb_filter) return false;
    if (!query) return true;
    const hay = normalizeText(`${v.v1} ${v.v2} ${v.v3} ${v.meaning_id}`);
    return hay.includes(query);
  });

  filtered.forEach((v) => {
    const tr = document.createElement("tr");
    const cells = [
      v.v1,
      v.v2,
      v.v3,
      v.type === "irregular" ? "Irregular" : "Regular",
      v.meaning_id,
      v.example_v2
    ];
    cells.forEach((val) => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

// ---------------------------------------------------------------------------
// 10. IELTS PREP ZONE (SPEAKING, WRITING, READING)
// ---------------------------------------------------------------------------
const SPEAKING_PROMPTS = {
  "1": [
    "Tell me about your hometown. What do you like most about living there?",
    "Do you prefer studying in the morning or at night? Why?",
    "What kind of music or movies do you enjoy in your free time?"
  ],
  "2": [
    "Describe a skill you learned recently. You should say: what it is, how you learned it, and why it is useful.",
    "Describe a memorable trip you took. You should say: where you went, who you went with, and why you enjoyed it."
  ],
  "3": [
    "How has technology changed the way people learn foreign languages today?",
    "Do you think remote work will permanently replace traditional offices in the future?"
  ]
};

const READING_PASSAGES = [
  {
    title: "Passage 1: The Rise of Remote Work",
    text: "Over the past decade, advances in cloud computing and video conferencing have transformed how companies operate. While remote work offers employees greater flexibility and eliminates daily commuting, several studies indicate that prolonged isolation can reduce spontaneous team collaboration. Consequently, many organizations now adopt a hybrid model that combines two or three office days with remote work.",
    questions: [
      {
        q: "1. Remote work completely removes the need for daily commuting.",
        answer: "TRUE",
        exp: "The passage states that remote work 'eliminates daily commuting'."
      },
      {
        q: "2. All companies have abandoned traditional offices permanently.",
        answer: "FALSE",
        exp: "The passage says many organizations adopt a 'hybrid model' with 2–3 office days."
      },
      {
        q: "3. Remote workers earn higher salaries than office workers.",
        answer: "NOT GIVEN",
        exp: "Salaries are never mentioned in the passage."
      }
    ]
  },
  {
    title: "Passage 2: Urban Vertical Farming",
    text: "Vertical farming grows crops in stacked indoor layers using LED lighting and hydroponics instead of soil. Because water is recirculated, vertical farms use up to 95 percent less water than conventional agriculture. However, high electricity costs for artificial lighting currently limit most commercial vertical farms to fast-growing leafy greens and herbs rather than staple grains like wheat or rice.",
    questions: [
      {
        q: "1. Vertical farming uses traditional soil in outdoor fields.",
        answer: "FALSE",
        exp: "It grows crops indoors using hydroponics 'instead of soil'."
      },
      {
        q: "2. Vertical farms can save up to 95% of water compared to conventional farming.",
        answer: "TRUE",
        exp: "Explicitly stated: 'use up to 95 percent less water'."
      },
      {
        q: "3. Vertical farming will replace all rice farms by 2030.",
        answer: "NOT GIVEN",
        exp: "No prediction about 2030 is mentioned."
      }
    ]
  }
];

function renderReadingDrill() {
  const passage = READING_PASSAGES[state.reading_index % READING_PASSAGES.length];
  document.getElementById("reading-title").textContent = passage.title;
  document.getElementById("reading-passage").textContent = passage.text;
  document.getElementById("reading-result").hidden = true;

  const container = document.getElementById("reading-questions");
  container.textContent = "";

  passage.questions.forEach((item, idx) => {
    const wrap = document.createElement("div");
    wrap.className = "reading-q-item";

    const qP = document.createElement("p");
    qP.textContent = item.q;
    wrap.appendChild(qP);

    const opts = document.createElement("div");
    opts.className = "reading-options";
    ["TRUE", "FALSE", "NOT GIVEN"].forEach((choice) => {
      const label = document.createElement("label");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `reading-q-${idx}`;
      radio.value = choice;
      label.append(radio, document.createTextNode(` ${choice}`));
      opts.appendChild(label);
    });
    wrap.appendChild(opts);
    container.appendChild(wrap);
  });
}

// ---------------------------------------------------------------------------
// 11. RANKED TRYOUT & FIREBASE LEADERBOARD
// ---------------------------------------------------------------------------
function getSeenHashes() {
  try {
    return JSON.parse(localStorage.getItem("seen_question_hashes") || "[]");
  } catch {
    return [];
  }
}

function getSeenQuestions() {
  try {
    const saved = JSON.parse(localStorage.getItem("seen_question_texts") || "[]");
    return Array.isArray(saved)
      ? saved.filter((question) => typeof question === "string").slice(-30)
      : [];
  } catch {
    return [];
  }
}

function saveSeenHashes(newHashes) {
  const combined = Array.from(new Set([...getSeenHashes(), ...(newHashes || [])])).slice(-200);
  localStorage.setItem("seen_question_hashes", JSON.stringify(combined));
}

function saveSeenQuestions(newQuestions) {
  const questions = [...getSeenQuestions(), ...(newQuestions || [])]
    .filter((question) => typeof question === "string" && question.trim())
    .map((question) => question.trim().slice(0, 220));
  const unique = new Map();
  questions.forEach((question) => {
    const normalized = question.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (normalized) unique.set(normalized, question);
  });
  localStorage.setItem("seen_question_texts", JSON.stringify(Array.from(unique.values()).slice(-100)));
}

function updateTryoutModelLabel() {
  const label = document.getElementById("tryout-models-used");
  if (!label) return;
  const names = { gemini: "Gemini", groq: "Groq" };
  const models = (state.tryout_models_used || []).map((provider) => names[provider]).filter(Boolean);
  label.hidden = models.length === 0;
  label.textContent = models.length
    ? `${state.ui_language === "id" ? "Dibuat dengan" : "Generated with"} ${models.join(" + ")}`
    : "";
}

function setAuthMessage(message) {
  const messageEl = document.getElementById("auth-message");
  messageEl.textContent = message;
  messageEl.hidden = !message;
}

function renderAuthState() {
  const modalTitle = document.getElementById("auth-modal-title");
  const accountButton = document.getElementById("btn-account");
  const accountStatus = document.getElementById("auth-account-status");
  const formPanel = document.getElementById("auth-form-panel");
  const signedInPanel = document.getElementById("auth-signed-in-panel");
  const submitButton = document.getElementById("btn-email-auth");
  const googleButton = document.getElementById("btn-google-signin");
  const authModeButton = document.getElementById("btn-auth-mode");
  const passwordInput = document.getElementById("auth-password");

  const accountLabel = accountButton.querySelector(".sidebar-action-label");
  const setAccountLabel = (value) => { if (accountLabel) accountLabel.textContent = value; };
  const accountName = state.auth_user?.displayName || state.auth_user?.email;
  accountButton.setAttribute(
    "aria-label",
    accountName
      ? `${state.ui_language === "id" ? "Akun" : "Account"}: ${accountName}`
      : I18N[state.ui_language].authTitle
  );
  modalTitle.textContent = state.auth_user
    ? (state.ui_language === "id" ? "Akun" : "Account")
    : I18N[state.ui_language].authTitle;
  if (!firebaseAuth) {
    setAccountLabel(I18N[state.ui_language].authTitle);
    accountStatus.textContent = I18N[state.ui_language].authFirebaseMissing;
    formPanel.hidden = false;
    signedInPanel.hidden = true;
    submitButton.disabled = true;
    googleButton.disabled = true;
    authModeButton.disabled = true;
    return;
  }

  submitButton.disabled = false;
  googleButton.disabled = false;
  authModeButton.disabled = false;
  if (state.auth_user) {
    const name = state.auth_user.displayName || state.auth_user.email || "Account";
    setAccountLabel(name.length > 16 ? `${name.slice(0, 15)}…` : name);
    accountStatus.textContent = `${state.ui_language === "id" ? "Masuk sebagai" : "Signed in as"} ${name}`;
    formPanel.hidden = true;
    signedInPanel.hidden = false;
    return;
  }

  setAccountLabel(I18N[state.ui_language].authTitle);
  accountStatus.textContent = state.ui_language === "id"
    ? "Masuk untuk menyimpan satu skor terbaik di leaderboard per akun."
    : "Sign in to keep one best leaderboard score per account.";
  formPanel.hidden = false;
  signedInPanel.hidden = true;
  document.getElementById("btn-email-auth").textContent =
    state.auth_mode === "register"
      ? I18N[state.ui_language].authRegister
      : I18N[state.ui_language].authSignIn;
  authModeButton.textContent =
    state.auth_mode === "register"
      ? I18N[state.ui_language].authHaveAccount
      : I18N[state.ui_language].authCreateAccount;
  passwordInput.autocomplete = state.auth_mode === "register" ? "new-password" : "current-password";
}

function openAuthModal() {
  setAuthMessage("");
  renderAuthState();
  document.getElementById("auth-modal").hidden = false;
  if (firebaseAuth && !state.auth_user) {
    document.getElementById("auth-email").focus();
  }
}

function closeAuthModal() {
  document.getElementById("auth-modal").hidden = true;
  setAuthMessage("");
}

function authErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": {
      id: "Email ini sudah terdaftar. Coba masuk, bukan daftar.",
      en: "That email already has an account. Sign in instead."
    },
    "auth/invalid-email": {
      id: "Masukkan alamat email yang valid.",
      en: "Enter a valid email address."
    },
    "auth/invalid-credential": {
      id: "Email atau kata sandi salah.",
      en: "The email or password is incorrect."
    },
    "auth/weak-password": {
      id: "Gunakan kata sandi minimal 6 karakter.",
      en: "Choose a password with at least 6 characters."
    },
    "auth/popup-blocked": {
      id: "Browser memblokir popup Google. Izinkan popup untuk localhost lalu coba lagi.",
      en: "Your browser blocked the Google sign-in popup. Allow popups for this site and try again."
    },
    "auth/popup-closed-by-user": {
      id: "Popup Google tertutup sebelum login selesai. Coba lagi; jika tertutup sendiri, cek provider Google dan domain yang diizinkan di Firebase.",
      en: "The Google popup closed before sign-in completed. Try again; if it closes by itself, check the Google provider and authorized domain in Firebase."
    },
    "auth/unauthorized-domain": {
      id: "Domain website belum diizinkan. Tambahkan localhost atau domain website di Authentication → Settings → Authorized domains.",
      en: "This website domain is not authorized. Add localhost or the site domain under Authentication → Settings → Authorized domains."
    },
    "auth/operation-not-allowed": {
      id: "Metode login ini belum aktif. Aktifkan Google atau Email/Password di Firebase Authentication.",
      en: "This sign-in method is disabled. Enable Google or Email/Password in Firebase Authentication."
    },
    "auth/network-request-failed": {
      id: "Koneksi ke Firebase gagal. Periksa internet/VPN lalu coba lagi.",
      en: "Firebase could not be reached. Check your internet connection or VPN and try again."
    },
    "auth/invalid-api-key": {
      id: "Firebase API key tidak valid. Periksa konfigurasi Firebase Web di app.js.",
      en: "The Firebase API key is invalid. Check the Firebase web config in app.js."
    }
  };
  const message = messages[error.code]?.[state.ui_language] || (
    state.ui_language === "id"
      ? "Login gagal. Periksa pengaturan Firebase dan coba lagi."
      : "Sign-in failed. Check your Firebase settings and try again."
  );
  return error.code ? `${message} (${error.code})` : message;
}

function initializeAuthUI() {
  document.getElementById("btn-account").addEventListener("click", openAuthModal);
  document.querySelectorAll("[data-close-auth]").forEach((element) => {
    element.addEventListener("click", closeAuthModal);
  });
  document.getElementById("btn-auth-mode").addEventListener("click", () => {
    state.auth_mode = state.auth_mode === "login" ? "register" : "login";
    setAuthMessage("");
    renderAuthState();
  });
  document.getElementById("btn-google-signin").addEventListener("click", async () => {
    if (!firebaseAuth) return;
    setAuthMessage("");
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await firebaseAuth.signInWithPopup(provider);
      closeAuthModal();
    } catch (error) {
      setAuthMessage(authErrorMessage(error));
    }
  });
  document.getElementById("auth-email-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!firebaseAuth) return;
    setAuthMessage("");
    const email = document.getElementById("auth-email").value.trim();
    const password = document.getElementById("auth-password").value;
    try {
      if (state.auth_mode === "register") {
        await firebaseAuth.createUserWithEmailAndPassword(email, password);
      } else {
        await firebaseAuth.signInWithEmailAndPassword(email, password);
      }
      closeAuthModal();
      event.target.reset();
    } catch (error) {
      setAuthMessage(authErrorMessage(error));
    }
  });
  document.getElementById("btn-sign-out").addEventListener("click", async () => {
    if (!firebaseAuth) return;
    try {
      await firebaseAuth.signOut();
      closeAuthModal();
    } catch (error) {
      setAuthMessage(authErrorMessage(error));
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !document.getElementById("auth-modal").hidden) closeAuthModal();
  });

  renderAuthState();
  // Show guest/device data immediately; Firebase auth state will replace it when available.
  loadChatSessionsForUser(null);
  loadLearningProgressForUser(null);
  if (firebaseAuth) {
    firebaseAuth.onAuthStateChanged((user) => {
      state.auth_user = user;
      renderAuthState();
      loadChatSessionsForUser(user);
      loadLearningProgressForUser(user);
      loadLeaderboard();
      if (user && state.pending_leaderboard_score) {
        const pending = state.pending_leaderboard_score;
        state.pending_leaderboard_score = null;
        saveScoreToLeaderboard(pending).then(() => {
          const notice = document.getElementById("leaderboard-save-notice");
          if (notice) {
            notice.textContent = state.ui_language === "id"
              ? "Skor berhasil disimpan ke leaderboard akunmu."
              : "Your score was saved to your account on the leaderboard.";
          }
          document.getElementById("btn-save-leaderboard-login")?.remove();
        }).catch((error) => {
          const notice = document.getElementById("leaderboard-save-notice");
          if (notice) notice.textContent = error.message;
        });
      }
    });
  }
}

function dedupeLeaderboardEntries(entries) {
  const bestByUser = new Map();
  (Array.isArray(entries) ? entries : []).forEach((entry) => {
    if (!entry || typeof entry !== "object") return;
    const username = String(entry.username || "").trim().slice(0, 24) || "Anonymous";
    const score = Number(entry.score);
    if (!Number.isFinite(score) || score < 0) return;

    const userId = typeof entry.user_id === "string" && entry.user_id
      ? entry.user_id
      : (typeof entry.uid === "string" && entry.uid ? entry.uid : "");
    const identity = userId || `name:${username.toLowerCase()}`;
    const previous = bestByUser.get(identity);
    if (!previous || score > Number(previous.score)) {
      bestByUser.set(identity, { ...entry, username, score });
    }
  });
  return Array.from(bestByUser.values()).sort((a, b) => b.score - a.score);
}

async function loadLeaderboard() {
  const listEl = document.getElementById("leaderboard-list");
  const statusEl = document.getElementById("firebase-status");
  listEl.textContent = "";

  let entries = [];
  if (db) {
    try {
      const snap = await db.collection("leaderboard").orderBy("score", "desc").limit(100).get();
      entries = snap.docs.map((doc) => ({
        ...doc.data(),
        user_id: doc.data().user_id || null
      }));
      statusEl.textContent = state.ui_language === "id" ? "Firestore aktif" : "Firestore live";
    } catch (e) {
      statusEl.textContent = state.ui_language === "id" ? "Firestore belum siap" : "Firestore unavailable";
      console.warn("Firestore read failed:", e);
      try {
        entries = JSON.parse(localStorage.getItem("local_leaderboard") || "[]");
      } catch {
        entries = [];
      }
    }
  } else {
    statusEl.textContent = I18N[state.ui_language].leaderboardLocalMode;
    try {
      entries = JSON.parse(localStorage.getItem("local_leaderboard") || "[]");
    } catch {
      entries = [];
    }
  }

  const top10 = dedupeLeaderboardEntries(entries).slice(0, 10);

  if (top10.length > 0) {
    const champ = top10[0];
    document.getElementById("champion-name").textContent = champ.username;
    document.getElementById("champion-meta").textContent = `${champ.rank_tier} • ${champ.score} RP`;
  } else {
    document.getElementById("champion-name").textContent =
      state.ui_language === "id" ? "Belum ada skor" : "No scores yet";
    document.getElementById("champion-meta").textContent =
      state.ui_language === "id" ? "Masuk untuk menjadi yang pertama" : "Sign in to be the first";
    const empty = document.createElement("li");
    empty.className = "lb-item";
    empty.textContent = I18N[state.ui_language].leaderboardEmpty;
    listEl.appendChild(empty);
  }

  top10.forEach((entry, idx) => {
    const li = document.createElement("li");
    li.className = "lb-item";

    const left = document.createElement("span");
    left.className = "lb-left";
    left.textContent = `#${idx + 1} ${entry.username} (${entry.rank_tier})`;

    const right = document.createElement("span");
    right.className = "lb-score";
    right.textContent = `${entry.score} RP`;

    li.append(left, right);
    listEl.appendChild(li);
  });
}

async function saveScoreToLeaderboard({ username, rank_tier, score }) {
  if (!firebaseAuth || !state.auth_user) return false;
  const playerName = String(
    username || state.auth_user.displayName || state.auth_user.email?.split("@")[0] || "Player"
  ).trim().slice(0, 24) || "Player";
  const record = {
    username: playerName,
    rank_tier,
    score,
    updated_at: new Date().toISOString()
  };

  if (db) {
    try {
      const playerRef = db.collection("leaderboard").doc(state.auth_user.uid);
      await db.runTransaction(async (transaction) => {
        const existing = await transaction.get(playerRef);
        if (!existing.exists || Number(score) > Number(existing.data().score)) {
          transaction.set(playerRef, {
            ...record,
            user_id: state.auth_user.uid,
            updated_at: firebase.firestore.FieldValue.serverTimestamp()
          });
        }
      });
    } catch (e) {
      console.warn("Firestore write failed:", e);
      throw new Error("Could not save your score. Check your Firebase login and Firestore rules.");
    }
  } else {
    let local = [];
    try {
      local = JSON.parse(localStorage.getItem("local_leaderboard") || "[]");
    } catch (error) {
      console.warn("Could not read local leaderboard:", error.message);
    }
    const identity = state.auth_user.uid;
    const existing = (Array.isArray(local) ? local : []).find((entry) => entry.user_id === identity);
    const entries = [
      ...(Array.isArray(local) ? local.filter((entry) => entry.user_id !== identity) : []),
      ...(existing && Number(existing.score) > Number(score)
        ? [existing]
        : [{ ...record, user_id: identity }])
    ];
    localStorage.setItem("local_leaderboard", JSON.stringify(dedupeLeaderboardEntries(entries).slice(0, 20)));
  }
  await loadLeaderboard();
  return true;
}

function loadTryoutStats() {
  try {
    const stats = JSON.parse(localStorage.getItem("tryout_stats") || "{}");
    state.tryout_streak = Number(stats.streak) || 0;
    state.tryout_best_streak = Number(stats.best_streak) || 0;
    state.tryout_total_rp = Number(stats.best_rp) || 0;
  } catch {
    state.tryout_streak = 0;
    state.tryout_best_streak = 0;
    state.tryout_total_rp = 0;
  }
  updateTryoutStatsUI();
}

function updateTryoutStatsUI() {
  const streakEl = document.getElementById("tryout-streak-stat");
  const rpEl = document.getElementById("tryout-rp-stat");
  if (streakEl) streakEl.textContent = `${state.ui_language === "id" ? "Streak" : "Streak"}: ${state.tryout_streak}`;
  if (rpEl) rpEl.textContent = `${state.ui_language === "id" ? "Best RP" : "Best RP"}: ${state.tryout_total_rp}`;
}

function saveTryoutStats() {
  localStorage.setItem("tryout_stats", JSON.stringify({
    streak: state.tryout_streak,
    best_streak: state.tryout_best_streak,
    best_rp: state.tryout_total_rp
  }));
  updateTryoutStatsUI();
}

function saveTryoutSession() {
  sessionStorage.setItem("active_tryout", JSON.stringify({
    token: state.tryout_token,
    questions: state.tryout_questions,
    modelsUsed: state.tryout_models_used,
    answers: state.tryout_answers,
    currentIndex: state.tryout_current_index,
    secondsLeft: state.tryout_seconds_left,
    username: document.getElementById("tryout-username").value.trim()
  }));
}

function renderTryoutQuestion() {
  const container = document.getElementById("tryout-questions-container");
  container.textContent = "";
  const idx = state.tryout_current_index;
  const q = state.tryout_questions[idx];
  if (!q) return;

  const card = document.createElement("div");
  card.className = "tryout-q-card";

  const title = document.createElement("p");
  title.textContent = `${idx + 1}. [${q.category}] ${q.question}`;
  card.appendChild(title);

  (q.options || []).forEach((optText, optIdx) => {
    const label = document.createElement("label");
    label.className = "tryout-opt";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = `tryout-q-${idx}`;
    radio.value = String(optIdx);
    radio.checked = state.tryout_answers[idx] === optIdx;
    radio.addEventListener("change", () => {
      state.tryout_answers[idx] = optIdx;
      saveTryoutSession();
    });
    label.append(radio, document.createTextNode(` ${optText}`));
    card.appendChild(label);
  });

  const nav = document.createElement("div");
  nav.className = "tryout-question-nav";

  const prev = document.createElement("button");
  prev.type = "button";
  prev.className = "btn-secondary";
  prev.textContent = state.ui_language === "id" ? "← Sebelumnya" : "← Previous";
  prev.disabled = idx === 0;
  prev.addEventListener("click", () => {
    state.tryout_current_index -= 1;
    saveTryoutSession();
    renderTryoutQuestion();
  });

  const next = document.createElement("button");
  next.type = "button";
  next.className = "btn-primary";
  next.textContent = idx === state.tryout_questions.length - 1
    ? (state.ui_language === "id" ? "Review Jawaban" : "Review Answers")
    : (state.ui_language === "id" ? "Selanjutnya →" : "Next →");
  next.addEventListener("click", () => {
    if (idx < state.tryout_questions.length - 1) {
      state.tryout_current_index += 1;
    } else {
      const firstUnanswered = state.tryout_answers.findIndex((answer) => typeof answer !== "number");
      if (firstUnanswered >= 0) state.tryout_current_index = firstUnanswered;
    }
    saveTryoutSession();
    renderTryoutQuestion();
  });

  nav.append(prev, next);
  card.appendChild(nav);
  container.appendChild(card);
  document.getElementById("tryout-progress").textContent =
    `${idx + 1} / ${state.tryout_questions.length}`;
}

async function startRankedTryout() {
  const btn = document.getElementById("btn-start-tryout");
  btn.disabled = true;
  btn.textContent = state.ui_language === "id" ? "Membuat 10 Soal Unik..." : "Generating 10 Unique Questions...";

  try {
    const res = await fetch("/api/tryout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "start",
        seen_question_hashes: getSeenHashes(),
        seen_questions: getSeenQuestions(),
        ui_lang: state.ui_language
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to start tryout");

    state.tryout_token = data.session_token;
    state.tryout_seconds_left = data.time_limit_seconds || 300;
    state.tryout_questions = data.questions || [];
    state.tryout_models_used = Array.isArray(data.models_used) ? data.models_used : [];
    saveSeenHashes(state.tryout_questions.map((question) => question.hash));
    saveSeenQuestions(state.tryout_questions.map((question) => question.question));
    state.tryout_answers = new Array(state.tryout_questions.length);
    state.tryout_current_index = 0;
    updateTryoutModelLabel();
    renderTryoutQuestion();
    saveTryoutSession();

    document.getElementById("tryout-setup").hidden = true;
    document.getElementById("tryout-results").hidden = true;
    document.getElementById("tryout-active").hidden = false;
    clearInterval(state.tryout_timer_id);
    state.tryout_timer_id = setInterval(() => {
      state.tryout_seconds_left -= 1;
      saveTryoutSession();
      const mins = String(Math.floor(Math.max(0, state.tryout_seconds_left) / 60)).padStart(2, "0");
      const secs = String(Math.max(0, state.tryout_seconds_left) % 60).padStart(2, "0");
      document.getElementById("tryout-timer").textContent = `${mins}:${secs}`;
      if (state.tryout_seconds_left <= 0) {
        clearInterval(state.tryout_timer_id);
        submitRankedTryout();
      }
    }, 1000);
  } catch (err) {
    alert(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = I18N[state.ui_language].startTryoutBtn;
  }
}

async function submitRankedTryout() {
  clearInterval(state.tryout_timer_id);
  const btn = document.getElementById("btn-submit-tryout");
  btn.disabled = true;

  const answers = state.tryout_answers.map((answer) => typeof answer === "number" ? answer : -1);

  const username = document.getElementById("tryout-username").value.trim() || "Player";

  try {
    const res = await fetch("/api/tryout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "submit",
        session_token: state.tryout_token,
        answers,
        username
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Grading failed");

    saveSeenHashes(data.new_hashes);
    let currentRun = 0;
    let longestRun = 0;
    (data.results || []).forEach((r) => {
      if (r.is_correct) {
        currentRun += 1;
        longestRun = Math.max(longestRun, currentRun);
      } else {
        currentRun = 0;
      }
    });
    state.tryout_streak = longestRun;
    state.tryout_best_streak = Math.max(state.tryout_best_streak, longestRun);
    state.tryout_total_rp = Math.max(state.tryout_total_rp, Number(data.score) || 0);
    saveTryoutStats();
    sessionStorage.removeItem("active_tryout");
    let leaderboardMessage = "";
    let loginRequired = false;
    try {
      const saved = await saveScoreToLeaderboard({
        username,
        rank_tier: data.rank_tier,
        score: data.score
      });
      loginRequired = saved === false;
      if (loginRequired) {
        state.pending_leaderboard_score = {
          username,
          rank_tier: data.rank_tier,
          score: data.score
        };
        leaderboardMessage = state.ui_language === "id"
          ? "Masuk untuk menyimpan skor di leaderboard global."
          : "Sign in to save your score to the global leaderboard.";
      }
    } catch (error) {
      leaderboardMessage = error.message;
    }

    const resultsEl = document.getElementById("tryout-results");
    resultsEl.textContent = "";

    const summary = document.createElement("div");
    summary.className = "prompt-box";
    summary.textContent = `Score: ${data.score} RP | Tier: ${data.rank_tier} | Correct: ${data.correct_count}/${data.total} (${data.elapsed_seconds}s)`;
    resultsEl.appendChild(summary);
    if (leaderboardMessage) {
      const notice = document.createElement("p");
      notice.className = "prompt-box";
      notice.id = "leaderboard-save-notice";
      notice.textContent = leaderboardMessage;
      resultsEl.appendChild(notice);
      if (loginRequired) {
        const signInButton = document.createElement("button");
        signInButton.type = "button";
        signInButton.className = "btn-secondary";
        signInButton.id = "btn-save-leaderboard-login";
        signInButton.textContent = state.ui_language === "id" ? "Masuk / Daftar" : "Sign in / Register";
        signInButton.addEventListener("click", openAuthModal);
        resultsEl.appendChild(signInButton);
      }
    }

    (data.results || []).forEach((r) => {
      const item = document.createElement("div");
      item.className = "tryout-q-card";
      const status = r.is_correct ? "Correct" : "Incorrect";
      const exp = state.ui_language === "id" ? r.explanation_id : r.explanation_en;
      item.textContent = `Q${r.index + 1}: ${status} — ${exp}`;
      resultsEl.appendChild(item);
    });

    const retryBtn = document.createElement("button");
    retryBtn.className = "btn-primary btn-lg";
    retryBtn.textContent = state.ui_language === "id" ? "Main Lagi (Soal Baru)" : "Play Again (New Questions)";
    retryBtn.addEventListener("click", () => {
      document.getElementById("tryout-results").hidden = true;
      document.getElementById("tryout-setup").hidden = false;
    });
    resultsEl.appendChild(retryBtn);

    document.getElementById("tryout-active").hidden = true;
    resultsEl.hidden = false;
  } catch (err) {
    alert(`Error: ${err.message}`);
  } finally {
    btn.disabled = false;
  }
}

// ---------------------------------------------------------------------------
// 12. UI NAVIGATION & INITIALIZATION
// ---------------------------------------------------------------------------
function restoreTryoutSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem("active_tryout") || "null");
    if (!saved?.token || !Array.isArray(saved.questions) || saved.questions.length === 0) return;
    state.tryout_token = saved.token;
    state.tryout_questions = saved.questions;
    state.tryout_models_used = Array.isArray(saved.modelsUsed) ? saved.modelsUsed : [];
    updateTryoutModelLabel();
    state.tryout_answers = Array.isArray(saved.answers)
      ? saved.answers
      : new Array(saved.questions.length);
    state.tryout_current_index = Math.min(
      Math.max(Number(saved.currentIndex) || 0, 0),
      saved.questions.length - 1
    );
    state.tryout_seconds_left = Math.max(Number(saved.secondsLeft) || 300, 0);
    if (saved.username) document.getElementById("tryout-username").value = saved.username;

    document.getElementById("tryout-setup").hidden = true;
    document.getElementById("tryout-results").hidden = true;
    document.getElementById("tryout-active").hidden = false;
    renderTryoutQuestion();

    clearInterval(state.tryout_timer_id);
    state.tryout_timer_id = setInterval(() => {
      state.tryout_seconds_left -= 1;
      saveTryoutSession();
      const mins = String(Math.floor(Math.max(0, state.tryout_seconds_left) / 60)).padStart(2, "0");
      const secs = String(Math.max(0, state.tryout_seconds_left) % 60).padStart(2, "0");
      document.getElementById("tryout-timer").textContent = `${mins}:${secs}`;
      if (state.tryout_seconds_left <= 0) {
        clearInterval(state.tryout_timer_id);
        submitRankedTryout();
      }
    }, 1000);
  } catch {
    sessionStorage.removeItem("active_tryout");
  }
}

function applyLanguage(lang) {
  state.ui_language = lang;
  document.documentElement.lang = lang;
  document.getElementById("lang-code").textContent = lang.toUpperCase();

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.placeholder = dict[key];
  });

  renderChatProviderOptions();
  renderVoiceProviderOptions();
  updateMoodUI(state.active_mood);
  renderAuthState();
  renderChatHistoryList();
  renderLessonsGrid();
  updateTryoutModelLabel();
  loadLessons();
}

const WORKSPACE_META = {
  tutor:   { title: "AI Tutor",     subtitle: "Practice English naturally — chat with your tutor and get gentle corrections.", titleId: "AI Tutor", subtitleId: "Latihan Inggris alami — ngobrol dengan tutor dan dapatkan koreksi lembut." },
  lessons: { title: "Lessons & Roleplay", subtitle: "Pick a real-world scenario and practice with guided missions.", titleId: "Pelajaran & Roleplay", subtitleId: "Pilih skenario dunia nyata dan latihan dengan misi terpandu." },
  verbs:   { title: "V1-V2-V3 Lab",       subtitle: "Master verb forms and fix your past-tense sentences.", titleId: "Lab V1-V2-V3", subtitleId: "Kuasai bentuk kata kerja dan perbaiki kalimat past tense-mu." },
  ielts:   { title: "IELTS Prep",         subtitle: "Train speaking, writing, and reading with instant feedback.", titleId: "Persiapan IELTS", subtitleId: "Latih speaking, writing, dan reading dengan feedback instan." },
  tryout:  { title: "Ranked Tryout",      subtitle: "Test your skills, earn RP, and climb the leaderboard.", titleId: "Ranked Tryout", subtitleId: "Uji kemampuanmu, kumpulkan RP, dan naik leaderboard." }
};

function switchTab(tabId) {
  const activePanelId = `panel-${tabId}`;
  document.body.classList.toggle("view-tutor", tabId === "tutor");
  document.querySelectorAll(".tab-btn").forEach((button) => {
    const active = button.dataset.tab === tabId;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const active = panel.id === activePanelId;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
    panel.setAttribute("aria-hidden", String(!active));
    if ("inert" in panel) panel.inert = !active;
  });
  const meta = WORKSPACE_META[tabId];
  const titleEl = document.getElementById("workspace-title");
  const subEl = document.getElementById("workspace-subtitle");
  if (meta && titleEl) titleEl.textContent = (state.ui_language === "id" ? meta.titleId : meta.title);
  if (meta && subEl) subEl.textContent = (state.ui_language === "id" ? meta.subtitleId : meta.subtitle);
  const main = document.querySelector(".main-content");
  if (main) main.scrollTop = 0;
}

const SECTION_GUIDES = {
  lessons: {
    icon: "book",
    titleId: "Panduan Lessons & Roleplay",
    titleEn: "Lessons & Roleplay Guide",
    textId: "Pilih satu skenario, baca kosakata dan mission, lalu tekan “Mulai Misi Roleplay”. Kamu akan dipindahkan ke chat Liam untuk memulai percakapan.",
    textEn: "Choose a scenario, review the vocabulary and mission, then press “Start Roleplay Mission”. Liam will guide you in the chat."
  },
  verbs: {
    icon: "flask",
    titleId: "Panduan V1-V2-V3 Lab",
    titleEn: "V1-V2-V3 Lab Guide",
    textId: "Gunakan tiga kartu sebagai ringkasan tense, cari kata kerja, lalu cek kalimatmu untuk melihat pembetulan dan penjelasan Liam.",
    textEn: "Use the tense cards as a summary, search for a verb, and submit a sentence to Liam for correction and explanation."
  },
  ielts: {
    icon: "cap",
    titleId: "Panduan IELTS Prep",
    titleEn: "IELTS Prep Guide",
    textId: "Pilih Speaking, Writing, atau Reading. Kerjakan satu latihan, kirim jawabanmu, lalu baca feedback sebelum lanjut.",
    textEn: "Choose Speaking, Writing, or Reading. Complete a task, submit your answer, and review the feedback before moving on."
  },
  tryout: {
    icon: "trophy",
    titleId: "Panduan Ranked Tryout",
    titleEn: "Ranked Tryout Guide",
    textId: "Masukkan nama, kerjakan satu soal pada satu waktu, gunakan Next untuk berpindah, lalu kirim semua jawaban untuk skor dan streak.",
    textEn: "Enter a name, answer one question at a time, use Next to move between questions, then submit for your score and streak."
  }
};

function openGuide(key, options = {}) {
  const guide = SECTION_GUIDES[key];
  if (!guide) return;
  document.getElementById("guide-modal-icon").innerHTML = (window.UI_ICONS && window.UI_ICONS[guide.icon]) || "";
  document.getElementById("guide-modal-title").textContent =
    tutorNamedText(state.ui_language === "id" ? guide.titleId : guide.titleEn);
  document.getElementById("guide-modal-text").textContent =
    tutorNamedText(options.text || (state.ui_language === "id" ? guide.textId : guide.textEn));
  document.getElementById("guide-modal").hidden = false;
}

function closeGuide() {
  document.getElementById("guide-modal").hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  // Enforce exactly one visible feature panel from the first render.
  switchTab("tutor");

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabId = btn.dataset.tab;
      switchTab(tabId);
      if (SECTION_GUIDES[tabId]) {
        const seenKey = `guide_seen_${tabId}`;
        if (!localStorage.getItem(seenKey)) {
          openGuide(tabId);
          localStorage.setItem(seenKey, "true");
        }
      }
    });
  });

  document.querySelectorAll("[data-close-guide]").forEach((el) => {
    el.addEventListener("click", closeGuide);
  });
  document.getElementById("guide-modal-start").addEventListener("click", closeGuide);

  // Language toggle
  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(state.ui_language === "id" ? "en" : "id");
  });

  // Auto-speak toggle
  document.getElementById("autospeak-toggle").addEventListener("click", (e) => {
    state.auto_speak = !state.auto_speak;
    e.currentTarget.classList.toggle("active", state.auto_speak);
    e.currentTarget.innerHTML = state.auto_speak ? UI_ICONS.speaker : UI_ICONS.speakerOff;
    e.currentTarget.setAttribute("aria-pressed", String(state.auto_speak));
  });

  const modelPicker = document.getElementById("chat-model-picker");
  const modelButton = document.getElementById("chat-model-button");
  const modelMenu = document.getElementById("chat-model-menu");
  const setModelMenuOpen = (open) => {
    modelMenu.hidden = !open;
    modelButton.setAttribute("aria-expanded", String(open));
  };

  modelButton.addEventListener("click", () => {
    setModelMenuOpen(modelMenu.hidden);
  });
  modelMenu.addEventListener("click", (e) => {
    const option = e.target.closest("[data-provider]");
    if (!option || option.disabled) return;
    state.ai_provider = option.dataset.provider;
    try {
      localStorage.setItem("chat_provider", state.ai_provider);
    } catch (err) {
      console.warn("Could not save AI provider:", err.message);
    }
    renderChatProviderOptions();
    setModelMenuOpen(false);
    modelButton.focus();
  });
  document.addEventListener("click", (e) => {
    if (!modelPicker.contains(e.target)) setModelMenuOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modelMenu.hidden) {
      setModelMenuOpen(false);
      modelButton.focus();
    }
  });

  const voicePicker = document.getElementById("chat-voice-picker");
  const voiceButton = document.getElementById("chat-voice-button");
  const voiceMenu = document.getElementById("chat-voice-menu");
  const setVoiceMenuOpen = (open) => {
    voiceMenu.hidden = !open;
    voiceButton.setAttribute("aria-expanded", String(open));
  };

  voiceButton.addEventListener("click", () => {
    setVoiceMenuOpen(voiceMenu.hidden);
  });
  voiceMenu.addEventListener("click", (e) => {
    const option = e.target.closest("[data-voice-provider]");
    if (!option || option.disabled) return;
    if (state.chat_request_in_progress || state.mission_review_in_progress || state.mission_quiz_loading) return;
    const previousTutorId = getTutorProfile().id;
    state.voice_provider = option.dataset.voiceProvider;
    try {
      localStorage.setItem("voice_provider", state.voice_provider);
    } catch (err) {
      console.warn("Could not save voice provider:", err.message);
    }
    renderVoiceProviderOptions();
    const nextProfile = getTutorProfile();
    if (previousTutorId !== nextProfile.id && state.roleplay) {
      state.roleplay = null;
      syncRoleplayBanner();
    }
    if (state.current_chat_session && state.current_chat_session.messages.length && previousTutorId !== nextProfile.id) {
      createChatSession(nextProfile);
    } else if (state.current_chat_session && !state.current_chat_session.messages.length) {
      state.current_chat_session.tutor_id = nextProfile.id;
      state.current_chat_session.tutor_name = nextProfile.name;
      state.current_chat_session.tutor_avatar = nextProfile.avatar;
      state.current_chat_session.voice_provider = state.voice_provider;
    }
    setVoiceMenuOpen(false);
    voiceButton.focus();
  });
  document.addEventListener("click", (e) => {
    if (!voicePicker.contains(e.target)) setVoiceMenuOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !voiceMenu.hidden) {
      setVoiceMenuOpen(false);
      voiceButton.focus();
    }
  });

  // Sidebar conversation history
  document.getElementById("btn-new-chat")?.addEventListener("click", () => {
    if (state.chat_request_in_progress || state.mission_review_in_progress || state.mission_quiz_loading) return;
    switchTab("tutor");
    createChatSession(getTutorProfile());
    document.getElementById("chat-input")?.focus();
  });
  document.getElementById("chat-history-list")?.addEventListener("click", (event) => {
    const item = event.target.closest("[data-chat-session-id]");
    if (!item) return;
    switchTab("tutor");
    openChatSession(item.dataset.chatSessionId);
  });

  // Chat form & quick prompts
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.chat_request_in_progress) return;
    const msg = chatInput.value;
    chatInput.value = "";
    handleChatSubmit(msg);
  });

  document.querySelectorAll(".quick-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      chatInput.value = "";
      handleChatSubmit(pill.dataset.prompt);
    });
  });

  document.getElementById("btn-reset-session").addEventListener("click", () => {
    state.mistake_count = 0;
    state.recent_messages = [];
    updateMoodUI("chill");
  });

  document.getElementById("btn-complete-roleplay").addEventListener("click", verifyRoleplayMission);
  document.getElementById("btn-exit-roleplay").addEventListener("click", () => {
    if (state.mission_review_in_progress) return;
    state.roleplay = null;
    syncRoleplayBanner();
  });

  // Speech Recognition on Chat & IELTS
  attachSpeechRecognition(
    document.getElementById("btn-mic-chat"),
    chatInput,
    () => (state.ui_language === "id" ? "id-ID" : "en-US")
  );
  attachSpeechRecognition(
    document.getElementById("btn-mic-ielts"),
    document.getElementById("ielts-speaking-input"),
    () => "en-US"
  );

  // V1-V2-V3 Lab listeners
  document.getElementById("verb-search").addEventListener("input", renderVerbsTable);
  document.querySelectorAll("[data-verb-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-verb-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.verb_filter = btn.dataset.verbFilter;
      renderVerbsTable();
    });
  });

  document.getElementById("verb-check-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = document.getElementById("verb-check-input").value.trim();
    if (!input) return;
    const out = document.getElementById("verb-check-result");
    out.hidden = false;
    out.textContent = `Checking with ${getTutorProfile().name}...`;
    try {
      const data = await callChatApi({
        message: input,
        mode: "verb_check",
        mistake_count: state.mistake_count,
        ui_lang: state.ui_language
      });
      out.textContent = `${noEmoji(data.english_reply)}\n\nID · ${noEmoji(data.indo_translation)}\n${noEmoji(data.grammar_tip_id)}`;
      out.style.whiteSpace = "pre-line";
    } catch (err) {
      out.textContent = `Error: ${err.message}`;
    }
  });

  // IELTS Subtabs
  document.querySelectorAll("[data-ielts-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-ielts-tab]").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".ielts-subpanel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`ielts-${btn.dataset.ieltsTab}`).classList.add("active");
    });
  });

  document.getElementById("btn-new-speaking-q").addEventListener("click", () => {
    const part = document.getElementById("ielts-part-select").value;
    const list = SPEAKING_PROMPTS[part] || SPEAKING_PROMPTS["1"];
    const picked = list[Math.floor(Math.random() * list.length)];
    document.getElementById("ielts-speaking-prompt").textContent = picked;
    if (state.auto_speak) speakText(picked, "en-US");
  });

  document.getElementById("ielts-speaking-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const ans = document.getElementById("ielts-speaking-input").value.trim();
    if (!ans) return;
    const out = document.getElementById("ielts-speaking-result");
    out.hidden = false;
    out.textContent = "Evaluating speaking response...";
    try {
      const data = await callChatApi({
        message: ans,
        mode: "ielts_speaking",
        ielts_part: document.getElementById("ielts-part-select").value,
        ui_lang: state.ui_language
      });
      out.textContent = `${noEmoji(data.english_reply)}\n\nID · ${noEmoji(data.indo_translation)}\n${noEmoji(data.grammar_tip_id)}`;
      out.style.whiteSpace = "pre-line";
      if (state.auto_speak) speakText(data.english_reply, "en-US");
    } catch (err) {
      out.textContent = `Error: ${err.message}`;
    }
  });

  const writingInput = document.getElementById("ielts-writing-input");
  writingInput.addEventListener("input", () => {
    const words = writingInput.value.trim() ? writingInput.value.trim().split(/\s+/).length : 0;
    document.getElementById("word-count").textContent = `${words} words`;
  });

  document.getElementById("btn-grade-writing").addEventListener("click", async () => {
    const essay = writingInput.value.trim();
    if (!essay) return;
    const out = document.getElementById("ielts-writing-result");
    out.hidden = false;
    out.textContent = "Grading IELTS essay...";
    try {
      const data = await callChatApi({
        message: essay,
        mode: "ielts_writing",
        ui_lang: state.ui_language
      });
      out.textContent = "";
      if (data.band_score !== null) {
        const badge = document.createElement("div");
        badge.className = "band-badge";
        badge.textContent = `Estimated Band Score: ${data.band_score.toFixed(1)}`;
        out.appendChild(badge);
      }
      const feedback = document.createElement("p");
      feedback.style.whiteSpace = "pre-line";
      feedback.textContent = `${noEmoji(data.english_reply)}\n\nID · ${noEmoji(data.indo_translation)}\n\n${noEmoji(data.grammar_tip_id)}`;
      out.appendChild(feedback);
    } catch (err) {
      out.textContent = `Error: ${err.message}`;
    }
  });

  document.getElementById("btn-switch-passage").addEventListener("click", () => {
    state.reading_index += 1;
    renderReadingDrill();
  });

  document.getElementById("btn-check-reading").addEventListener("click", () => {
    const passage = READING_PASSAGES[state.reading_index % READING_PASSAGES.length];
    const out = document.getElementById("reading-result");
    out.hidden = false;
    out.textContent = "";
    let score = 0;

    passage.questions.forEach((item, idx) => {
      const checked = document.querySelector(`input[name="reading-q-${idx}"]:checked`);
      const userAns = checked ? checked.value : "No answer";
      const ok = userAns === item.answer;
      if (ok) score += 1;

      const p = document.createElement("p");
      p.textContent = `Q${idx + 1} (${ok ? "Correct" : "Incorrect"}) · Your answer: ${userAns} (Correct: ${item.answer}) — ${item.exp}`;
      out.appendChild(p);
    });

    const totalP = document.createElement("strong");
    totalP.textContent = `Score: ${score} / ${passage.questions.length}`;
    out.prepend(totalP);
  });

  // Ranked Tryout listeners
  document.getElementById("btn-start-tryout").addEventListener("click", startRankedTryout);
  document.getElementById("btn-submit-tryout").addEventListener("click", submitRankedTryout);

  // Initial Boot
  initializeAuthUI();
  applyLanguage("id");
  loadChatProviders();
  voiceProvidersReady = loadVoiceProviders();
  loadTryoutStats();
  loadVerbs();
  renderReadingDrill();
  loadLeaderboard();
  restoreTryoutSession();

  // The ELS welcome screen is the initial state; chat bubbles begin after the first prompt.
});
