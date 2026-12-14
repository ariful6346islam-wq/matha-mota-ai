'use strict';
/* MATHA MOTA AI v1.0 - Your Personal Smart Assistant */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = (x) => String(x).padStart(2, '0');

/* ---------- Translations ---------- */
// Bengali strings that live in index.html are auto-captured at start (see captureBn).
const I18N = {
  bn: {
    status_idle: 'প্রস্তুত', status_listening: 'শুনছি…', status_thinking: 'ভাবছি…', status_speaking: 'বলছি…',
    welcome: 'হ্যালো! আমি MATHA MOTA AI, আপনার ব্যক্তিগত স্মার্ট সহকারী। বাংলা বা ইংরেজিতে যেকোনো কিছু জিজ্ঞেস করুন। শুরু করতে আগে ⚙️ সেটিংসে গিয়ে আপনার Gemini API Key দিন।',
    chip1: 'আজকের জন্য একটি সহজ রুটিন বানাও', chip2: 'একটি মজার তথ্য বলো', chip3: 'আমাকে একটি ছোট গল্প শোনাও', chip4: 'Explain AI in simple words',
    no_key: 'আগে সেটিংসে Gemini API Key দিন',
    err_timeout: 'সময় শেষ হয়ে গেছে। আবার চেষ্টা করুন।', err_network: 'ইন্টারনেট সংযোগে সমস্যা। পরে চেষ্টা করুন।', err_offline: 'আপনি অফলাইনে আছেন।',
    err_key: 'API Key ঠিক নেই বা অনুমতি নেই। সেটিংসে কী পরীক্ষা করুন।', err_quota: 'ফ্রি সীমা শেষ বা অনেক বেশি অনুরোধ। কিছুক্ষণ পরে চেষ্টা করুন।',
    err_model: 'মডেলের নাম পাওয়া যায়নি। সেটিংসে মডেলের নাম বদলান।', err_blocked: 'নিরাপত্তার কারণে এই উত্তর দেওয়া যায়নি।',
    err_empty: 'AI কোনো উত্তর দেয়নি। আবার চেষ্টা করুন।', err_generic: 'একটি সমস্যা হয়েছে',
    no_sr: 'এই ব্রাউজারে ভয়েস ইনপুট নেই। Chrome ব্যবহার করুন।', sr_denied: 'মাইক্রোফোনের অনুমতি দিন (Chrome → সাইট সেটিংস)।',
    sr_nospeech: 'কিছু শুনতে পাইনি। আবার চেষ্টা করুন।', sr_network: 'ভয়েস চিনতে ইন্টারনেট লাগে।', sr_err: 'ভয়েস ইনপুটে সমস্যা হয়েছে',
    no_tts: 'এই ব্রাউজারে কথা বলার সুবিধা নেই।', no_bn_voice: 'বাংলা কণ্ঠ পাওয়া যায়নি। ফোনের Settings → Text-to-speech এ বাংলা ভয়েস ডেটা ইনস্টল করুন।',
    copied: 'কপি হয়েছে', copy_fail: 'কপি করা যায়নি', share_none: 'শেয়ার করার মতো উত্তর নেই', share_fail: 'শেয়ার করা যায়নি',
    rm_due: 'রিমাইন্ডার', rm_past: 'ভবিষ্যতের সময় দিন', rm_added: 'রিমাইন্ডার সেট হয়েছে', rm_late: 'সময় পেরিয়ে গেছে', rm_upcoming: 'আসছে', rm_done: 'সম্পন্ন', rm_empty: 'কোনো রিমাইন্ডার নেই',
    notif_granted: 'নোটিফিকেশন চালু ✅', notif_denied: 'নোটিফিকেশন বন্ধ — Chrome সাইট সেটিংসে চালু করুন', notif_default: 'নোটিফিকেশনের অনুমতি দেওয়া হয়নি', notif_unsupported: 'এই ব্রাউজারে নোটিফিকেশন নেই',
    pl_empty: 'এই দিনের জন্য কোনো কাজ নেই', pl_done_of: 'সম্পন্ন',
    mem_empty: 'কোনো স্মৃতি সংরক্ষিত নেই', mem_saved: 'সংরক্ষিত হয়েছে',
    confirm_chat: 'সব চ্যাট মুছে ফেলবেন?', confirm_mem: 'সব স্মৃতি মুছে ফেলবেন?', confirm_all: 'সব লোকাল ডেটা (API Key সহ) মুছে ফেলবেন?',
    cleared: 'মুছে ফেলা হয়েছে', del: 'মুছুন', key_ok: 'API Key ঠিক আছে ✅', storage_full: 'ফোনের স্টোরেজ ভরে গেছে',
    already_installed: 'অ্যাপ আগেই ইনস্টল করা আছে', install_manual: 'Chrome-এর ⋮ মেনু → "Add to Home screen" বা "Install app" চাপুন', installed: 'ইনস্টল হয়েছে 🎉',
    bad_number: 'সঠিক নম্বর দিন', bad_mail: 'সঠিক ইমেইল দিন', empty_q: 'আগে কিছু লিখুন',
    battery: 'ব্যাটারি', online: 'অনলাইন', offline: 'অফলাইন', conn: 'সংযোগ', default_voice: 'স্বয়ংক্রিয়',
    img_default: 'এই ছবিটা সম্পর্কে বলো', img_err: 'ছবি খোলা যায়নি', img_big: 'ছবি অনেক বড় (সর্বোচ্চ ২০ MB)', img_notimg: 'শুধু ছবি বাছুন', img_sent: 'ছবি',
    chip5: 'একটি পাহাড়ের উপর সূর্যোদয়ের ছবি বানাও', chip6: 'কাল সকাল ৮টায় ওষুধ খেতে মনে করাও',
    act_bad: 'কাজটি করা যায়নি (তথ্য অসম্পূর্ণ)', act_rem: 'রিমাইন্ডার সেট করেছি', act_mem: 'স্মৃতিতে সেভ করেছি', act_task: 'প্ল্যানারে যোগ করেছি',
    notif_hint: 'নোটিফিকেশন পেতে রিমাইন্ডার ট্যাবে "অনুমতি দিন" চাপুন।',
    img_ok: 'ঠিক আছে, ছবিটা বানাচ্ছি।', img_making: 'ছবি বানাচ্ছি… (১৫-৯০ সেকেন্ড লাগতে পারে)', img_save: 'সেভ', img_regen: '🔄 ছবিটা আবার বানাও',
    img_err_load: 'ছবি লোড হয়নি', img_paid: 'Gemini-র ছবি বানানো বিনামূল্যে নেই (বিলিং লাগে)। সেটিংসে "বিনামূল্যে" সেবা বেছে নিন।',
    img_timeout: 'ছবি বানাতে বেশি সময় লাগছে। আবার চেষ্টা করুন।', img_fail: 'ছবি বানানো যায়নি',
    img_saved: 'ডাউনলোড হয়েছে — ফোনের Downloads ফোল্ডারে দেখুন',
    img_save_manual: 'নিজে নিজে সেভ হয়নি। খোলা ছবিতে আঙুল চেপে ধরে "ছবি ডাউনলোড করুন" চাপুন।'
  },
  en: {
    nav_chat: 'Chat', nav_planner: 'Planner', nav_reminders: 'Reminders', nav_memory: 'Memory', nav_phone: 'Phone', nav_settings: 'Settings',
    chat_ph: 'Type your question…',
    pl_title: 'Daily Planner', pl_text_ph: 'Write a new task', pl_add: 'Add',
    rm_title: 'Smart Reminders', rm_text_ph: 'What should I remind you?', rm_add: 'Set reminder', notif_btn: 'Allow',
    rm_hint: 'Note: reminders work best while the app is open or recently used. If the app is fully closed, Android may delay or skip the notification.',
    mem_title: 'Personal Memory', mem_pref: 'Preference', mem_note: 'Note', mem_ph: 'What should I remember…', mem_add: 'Save', mem_clear: 'Delete all memories',
    mem_hint: 'These stay on your phone only. If "Use memory in chat" is on in Settings, they are sent to Gemini to help it answer.',
    ph_title: 'Phone Assistant', ph_call_title: 'Call / Message', ph_num_ph: '+8801XXXXXXXXX', ph_call: '📞 Call', ph_sms: '💬 SMS', ph_wa: '🟢 WhatsApp',
    ph_search_title: 'Search', ph_q_ph: 'What to search?', ph_mail_title: 'Email', ph_mail_ph: 'email@example.com', ph_mail: '✉️ Compose email',
    ph_quick: 'Quick shortcuts', ph_settings: '⚙️ Phone settings', ph_alarm: '⏰ Alarm app', ph_store: '🛒 Play Store', ph_share: '📤 Share last answer', ph_copy: '📋 Copy last answer',
    ph_info: 'Device info',
    ph_note: 'Safety: this app never reads your contacts, messages, location or files. Each shortcut opens only when you tap it. Some shortcuts may not work on every phone.',
    st_title: 'Settings', st_lang: 'Language', st_theme: 'Theme', st_dark: 'Dark (default)', st_light: 'Light',
    st_api: 'AI connection (Gemini)', st_key: 'Gemini API Key', st_model: 'Model', st_test: 'Test key', st_usemem: 'Use my memory in chat',
    st_privacy: 'Your API key stays on this phone and is only sent to Google\'s Gemini servers. Get a free key at aistudio.google.com/apikey in your browser.',
    st_voice: 'Voice', st_autospeak: 'Read answers aloud automatically', st_rate: 'Speech speed', st_reclang: 'Listening language', st_voicesel: 'Voice',
    st_app: 'App', st_install: '📲 Install app', st_data: 'Data', st_clearchat: 'Clear chat', st_clearall: 'Delete all local data',
    status_idle: 'Ready', status_listening: 'Listening…', status_thinking: 'Thinking…', status_speaking: 'Speaking…',
    welcome: 'Hello! I\'m MATHA MOTA AI, your personal smart assistant. Ask me anything in Bengali or English. To begin, open ⚙️ Settings and enter your Gemini API key.',
    chip1: 'Make a simple routine for today', chip2: 'Tell me a fun fact', chip3: 'Tell me a short story', chip4: 'Explain AI in simple words',
    no_key: 'Please enter your Gemini API key in Settings first',
    err_timeout: 'Timed out. Please try again.', err_network: 'Network problem. Try again later.', err_offline: 'You are offline.',
    err_key: 'API key is invalid or not allowed. Check it in Settings.', err_quota: 'Free limit reached or too many requests. Try again shortly.',
    err_model: 'Model name not found. Change the model in Settings.', err_blocked: 'This answer was blocked for safety reasons.',
    err_empty: 'The AI returned no answer. Try again.', err_generic: 'Something went wrong',
    no_sr: 'Voice input is not supported in this browser. Use Chrome.', sr_denied: 'Please allow the microphone (Chrome → Site settings).',
    sr_nospeech: 'I heard nothing. Try again.', sr_network: 'Voice recognition needs internet.', sr_err: 'Voice input problem',
    no_tts: 'Speech output is not available in this browser.', no_bn_voice: 'No Bengali voice found. Install Bengali voice data in phone Settings → Text-to-speech.',
    copied: 'Copied', copy_fail: 'Could not copy', share_none: 'Nothing to share yet', share_fail: 'Could not share',
    rm_due: 'Reminder', rm_past: 'Pick a future time', rm_added: 'Reminder set', rm_late: 'time has passed', rm_upcoming: 'upcoming', rm_done: 'done', rm_empty: 'No reminders',
    notif_granted: 'Notifications on ✅', notif_denied: 'Notifications blocked — enable in Chrome site settings', notif_default: 'Notification permission not given', notif_unsupported: 'Notifications are not supported here',
    pl_empty: 'No tasks for this day', pl_done_of: 'done',
    mem_empty: 'No saved memories', mem_saved: 'Saved',
    confirm_chat: 'Delete the whole chat?', confirm_mem: 'Delete all memories?', confirm_all: 'Delete ALL local data (including API key)?',
    cleared: 'Deleted', del: 'Delete', key_ok: 'API key works ✅', storage_full: 'Phone storage is full',
    already_installed: 'App is already installed', install_manual: 'Tap Chrome ⋮ menu → "Add to Home screen" or "Install app"', installed: 'Installed 🎉',
    bad_number: 'Enter a valid number', bad_mail: 'Enter a valid email', empty_q: 'Type something first',
    battery: 'Battery', online: 'Online', offline: 'Offline', conn: 'Connection', default_voice: 'Automatic',
    img_default: 'Tell me about this photo', img_err: 'Could not open the photo', img_big: 'Photo is too large (max 20 MB)', img_notimg: 'Please pick an image', img_sent: 'Photo',
    chip5: 'Create a picture of a sunrise over a mountain', chip6: 'Remind me tomorrow at 8 AM to take my medicine',
    act_bad: 'Could not do that (missing details)', act_rem: 'Reminder set', act_mem: 'Saved to memory', act_task: 'Added to planner',
    notif_hint: 'To get notifications, tap "Allow" in the Reminders tab.',
    img_ok: 'OK, creating the picture.', img_making: 'Creating the picture… (15-90 seconds)', img_save: 'Save', img_regen: '🔄 Create it again',
    img_err_load: 'Picture failed to load', img_paid: 'Gemini image generation is not free (billing required). Choose the free service in Settings.',
    img_timeout: 'Picture is taking too long. Try again.', img_fail: 'Could not create the picture',
    img_saved: 'Downloaded — check your phone\'s Downloads folder',
    img_save_manual: 'Could not save automatically. Press and hold the opened picture and tap "Download image".',
    st_imggen: 'Image creation', st_imgprov: 'Image service', st_prov_free: 'Free (Pollinations)', st_prov_gemini: 'Gemini (billing required)', st_imgmodel: 'Gemini image model',
    st_imghint: 'The free service can be slow, add a watermark or stop working suddenly. Your picture description is sent to Pollinations servers. Gemini image models are not in the free tier; you need billing enabled at Google.'
  }
};

/* ---------- Storage ---------- */
const LS = {
  get(k, d) {
    try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
  },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch (e) { toast(t('storage_full')); return false; }
  }
};

const DEFAULTS = {
  lang: 'bn', theme: 'dark', apiKey: '', model: 'gemini-2.5-flash',
  autoSpeak: false, rate: 1, recLang: 'bn-BD', voiceURI: '', useMemory: true,
  imgProvider: 'pollinations', imgModel: 'gemini-3.1-flash-lite-image'
};
let settings = Object.assign({}, DEFAULTS, LS.get('mm_settings', {}));
let chat = LS.get('mm_chat', []);
let memories = LS.get('mm_memories', []);
let reminders = LS.get('mm_reminders', []);
let tasks = LS.get('mm_tasks', []);
if (!Array.isArray(chat)) chat = [];
if (!Array.isArray(memories)) memories = [];
if (!Array.isArray(reminders)) reminders = [];
if (!Array.isArray(tasks)) tasks = [];
chat.forEach((m) => { if (m && m.gen && m.gen.state === 'loading') { m.gen.state = 'error'; m.gen.err = ''; } });

const saveSettings = () => LS.set('mm_settings', settings);
const saveChat = () => { if (chat.length > 100) chat = chat.slice(-100); LS.set('mm_chat', chat); };
const saveMem = () => LS.set('mm_memories', memories);
const saveRem = () => LS.set('mm_reminders', reminders);
const saveTasks = () => LS.set('mm_tasks', tasks);

/* ---------- Helpers ---------- */
function t(k) {
  const d = I18N[settings.lang] || I18N.bn;
  if (d[k] !== undefined) return d[k];
  if (I18N.bn[k] !== undefined) return I18N.bn[k];
  return k;
}
function n(x) {
  const s = String(x);
  return settings.lang === 'bn' ? s.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : s;
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function fmt(s) {
  return esc(s)
    .replace(/```(?:\w+)?\n?([\s\S]*?)```/g, '<pre>$1</pre>')
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
    .replace(/^\s*[*-]\s+/gm, '• ')
    .replace(/\n/g, '<br>');
}
function todayStr() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}
function toLocalInput(ms) {
  const d = new Date(ms);
  return todayStrOf(d) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}
function todayStrOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function locale() { return settings.lang === 'bn' ? 'bn-BD' : 'en-GB'; }
function fmtDate(ms) {
  try { return new Date(ms).toLocaleString(locale(), { dateStyle: 'medium', timeStyle: 'short' }); }
  catch (e) { return new Date(ms).toLocaleString(); }
}

let toastTimer = null;
function toast(msg, ms = 2600) {
  const box = $('#toast');
  if (!box) return;
  box.textContent = msg;
  box.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('show'), ms);
}
function banner(msg) {
  const b = $('#banner');
  b.textContent = msg;
  b.classList.remove('hidden');
  b.onclick = () => b.classList.add('hidden');
  setTimeout(() => b.classList.add('hidden'), 15000);
}

/* ---------- i18n apply ---------- */
function captureBn() {
  $$('[data-i18n]').forEach((e) => { if (I18N.bn[e.dataset.i18n] === undefined) I18N.bn[e.dataset.i18n] = e.textContent.trim(); });
  $$('[data-i18n-ph]').forEach((e) => { if (I18N.bn[e.dataset.i18nPh] === undefined) I18N.bn[e.dataset.i18nPh] = e.getAttribute('placeholder') || ''; });
}
function applyI18n() {
  document.documentElement.lang = settings.lang;
  $$('[data-i18n]').forEach((e) => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-ph]').forEach((e) => { e.setAttribute('placeholder', t(e.dataset.i18nPh)); });
  renderChips();
  setState(state);
}
function applyTheme() {
  document.documentElement.dataset.theme = settings.theme;
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute('content', settings.theme === 'light' ? '#eef3ff' : '#050b1f');
}

/* ---------- Tabs ---------- */
function showTab(name) {
  $$('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + name));
  $$('#nav button').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
  if (name === 'chat') scrollChat();
  if (name === 'planner') renderPlanner();
  if (name === 'reminders') { renderReminders(); updateNotif(); }
  if (name === 'memory') renderMemory();
  if (name === 'phone') renderInfo();
}

/* ---------- Orb state ---------- */
let state = 'idle';
function setState(s) {
  state = s;
  $('#orb').dataset.state = s;
  $('#statusText').textContent = t('status_' + s);
  $('#stopBtn').classList.toggle('hidden', s !== 'speaking');
  $('#micBtn').classList.toggle('active', s === 'listening');
}

/* ---------- Chat ---------- */
let busy = false;

function renderChips() {
  const box = $('#chips');
  box.innerHTML = '';
  ['chip1', 'chip2', 'chip5', 'chip6', 'chip3', 'chip4'].forEach((k) => {
    const b = el('button', null, t(k));
    b.type = 'button';
    b.onclick = () => send(t(k));
    box.appendChild(b);
  });
}
function scrollChat() {
  const m = $('#messages');
  requestAnimationFrame(() => { m.scrollTop = m.scrollHeight; });
}
const imgCache = {}; // generated images kept only while the app is open (by message timestamp)

function genBlock(m, i) {
  const box = el('div', 'gen');
  const g = m.gen;
  const src = imgCache[m.ts] || (g.state === 'ready' ? g.url || '' : '');
  if (g.state === 'loading') {
    box.appendChild(el('div', 'gen-load', '🎨 ' + t('img_making')));
  } else if (g.state === 'ready' && src) {
    const im = document.createElement('img');
    im.className = 'gen-img';
    im.alt = g.prompt;
    im.onerror = () => { g.state = 'error'; g.err = t('img_err_load'); delete imgCache[m.ts]; saveChat(); renderChat(); };
    im.src = src;
    box.appendChild(im);
    const a = el('div', 'msg-actions');
    const sv = el('button', null, '⬇ ' + t('img_save')); sv.type = 'button'; sv.dataset.act = 'save'; sv.dataset.i = i;
    const rg = el('button', null, t('img_regen')); rg.type = 'button'; rg.dataset.act = 'regen'; rg.dataset.i = i;
    a.append(sv, rg);
    box.appendChild(a);
  } else {
    if (g.err) box.appendChild(el('div', 'sub', '⚠️ ' + g.err));
    const a = el('div', 'msg-actions');
    const rg = el('button', null, t('img_regen')); rg.type = 'button'; rg.dataset.act = 'regen'; rg.dataset.i = i;
    a.appendChild(rg);
    box.appendChild(a);
  }
  return box;
}

function renderChat() {
  const box = $('#messages');
  box.innerHTML = '';
  if (!chat.length) {
    const w = el('div', 'msg ai');
    w.textContent = t('welcome');
    box.appendChild(w);
  }
  chat.forEach((m, i) => {
    const d = el('div', 'msg ' + (m.role === 'user' ? 'user' : 'ai'));
    d.innerHTML = fmt((m.hasImage ? '📷 ' : '') + m.text);
    if (m.role !== 'user') {
      if (m.gen) d.appendChild(genBlock(m, i));
      const a = el('div', 'msg-actions');
      const sp = el('button', null, '🔊'); sp.type = 'button'; sp.dataset.act = 'speak'; sp.dataset.i = i;
      const cp = el('button', null, '📋'); cp.type = 'button'; cp.dataset.act = 'copy'; cp.dataset.i = i;
      a.append(sp, cp);
      d.appendChild(a);
    }
    box.appendChild(d);
  });
  scrollChat();
}
function showTyping() {
  const d = el('div', 'msg ai typing');
  d.id = 'typing';
  d.innerHTML = '<span></span><span></span><span></span>';
  $('#messages').appendChild(d);
  scrollChat();
}
function hideTyping() { const x = $('#typing'); if (x) x.remove(); }
function errorBubble(msg) {
  const d = el('div', 'msg err', '⚠️ ' + msg);
  $('#messages').appendChild(d);
  scrollChat();
}

function buildSystem() {
  const d = new Date();
  const now = d.toLocaleString(locale(), { dateStyle: 'full', timeStyle: 'short' });
  const iso = toLocalInput(d.getTime());
  const wd = d.toLocaleDateString('en-US', { weekday: 'long' });
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* ignore */ }
  let s = 'You are MATHA MOTA AI, a friendly and smart personal assistant inside a mobile app. ' +
    'Reply in the same language the user writes in (Bengali or English). If the user writes Bengali, answer in natural, simple Bengali. ' +
    'Keep answers concise and easy to read on a phone. If the user sends a photo, look at it carefully and answer about what you see. ' +
    'Current date and time: ' + now + '. Current local date/time in ISO form: ' + iso + ' (' + wd + (tz ? ', timezone ' + tz : '') + '). ' +
    'You have tools. Call create_reminder when the user asks to be reminded of something (work out the exact future date and time from the current time; if the time is unclear, ask the user instead of guessing). ' +
    'Call save_memory only when the user explicitly asks you to remember something about them. Call add_task when the user wants a task or to-do added to their planner. ' +
    'Call generate_image when the user asks you to create, draw, generate or make an image, picture, photo, logo, poster or illustration; write its prompt in English with rich visual detail, translating from Bengali if needed. ' +
    'Never claim you did one of these things unless you called the tool. You may add a short friendly sentence in the user\'s language along with a tool call.';
  if (settings.useMemory && memories.length) {
    s += '\nThings the user saved for you to remember (use only when relevant):\n' +
      memories.slice(0, 40).map((m) => '- [' + m.type + '] ' + m.text).join('\n');
  }
  return s;
}
function buildContents(img) {
  let list = chat.slice(-14).map((m) => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] }));
  while (list.length && list[0].role !== 'user') list.shift();
  if (img && list.length) list[list.length - 1].parts.push({ inlineData: { mimeType: img.mime, data: img.data } });
  return list;
}

const TOOLS = [{
  functionDeclarations: [
    {
      name: 'create_reminder',
      description: 'Create a reminder that notifies the user at a specific future local date and time.',
      parameters: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Short reminder text in the user\'s language' },
          datetime: { type: 'string', description: 'Local date and time as YYYY-MM-DDTHH:MM (24-hour), in the future' }
        },
        required: ['title', 'datetime']
      }
    },
    {
      name: 'save_memory',
      description: 'Save something the user explicitly asked you to remember about them.',
      parameters: {
        type: 'object',
        properties: {
          text: { type: 'string', description: 'The thing to remember, in the user\'s language' },
          type: { type: 'string', enum: ['pref', 'note'], description: 'pref for a preference, note for a general note' }
        },
        required: ['text', 'type']
      }
    },
    {
      name: 'add_task',
      description: 'Add a to-do task to the user\'s daily planner.',
      parameters: {
        type: 'object',
        properties: {
          text: { type: 'string', description: 'Task text in the user\'s language' },
          date: { type: 'string', description: 'Date as YYYY-MM-DD' },
          time: { type: 'string', description: 'Optional time as HH:MM (24-hour)' }
        },
        required: ['text', 'date']
      }
    },
    {
      name: 'generate_image',
      description: 'Generate a new image from a description. Use when the user asks to create, draw or make a picture.',
      parameters: {
        type: 'object',
        properties: { prompt: { type: 'string', description: 'Detailed visual description in English' } },
        required: ['prompt']
      }
    }
  ]
}];

async function askGemini(contents, system, withTools) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 45000);
  const body = { systemInstruction: { parts: [{ text: system }] }, contents };
  if (withTools) body.tools = TOOLS;
  let res;
  try {
    res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(settings.model.trim()) + ':generateContent', {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': settings.apiKey.trim() },
      body: JSON.stringify(body)
    });
  } catch (e) {
    clearTimeout(timer);
    if (e && e.name === 'AbortError') throw new Error(t('err_timeout'));
    throw new Error(navigator.onLine ? t('err_network') : t('err_offline'));
  }
  clearTimeout(timer);
  let data = null;
  try { data = await res.json(); } catch (e) { /* ignore */ }
  if (!res.ok) {
    const msg = (data && data.error && data.error.message) || '';
    if (res.status === 401 || res.status === 403 || (res.status === 400 && /api key/i.test(msg))) throw new Error(t('err_key'));
    if (res.status === 429) throw new Error(t('err_quota'));
    if (res.status === 404) throw new Error(t('err_model'));
    throw new Error(t('err_generic') + ' (' + res.status + ') ' + msg.slice(0, 120));
  }
  const cand = data && data.candidates && data.candidates[0];
  const parts = (cand && cand.content && cand.content.parts) || [];
  let text = '';
  const calls = [];
  parts.forEach((p) => {
    if (p.text && !p.thought) text += p.text;
    const fc = p.functionCall || p.function_call;
    if (fc && fc.name) calls.push({ name: fc.name, args: fc.args || {} });
  });
  text = text.trim();
  if (!text && !calls.length) {
    if ((data && data.promptFeedback && data.promptFeedback.blockReason) || (cand && cand.finishReason === 'SAFETY')) throw new Error(t('err_blocked'));
    throw new Error(t('err_empty'));
  }
  return { text, calls };
}

/* ---------- Smart actions from chat (v1.2) ---------- */
function runAction(c) {
  const a = c.args || {};
  try {
    if (c.name === 'create_reminder') {
      const title = String(a.title || '').trim().slice(0, 200);
      const at = new Date(String(a.datetime || '').replace(' ', 'T')).getTime();
      if (!title || isNaN(at)) return '⚠️ ' + t('act_bad');
      if (at <= Date.now()) return '⚠️ ' + t('rm_past');
      reminders.push({ id: uid(), title, at, done: false, notified: false });
      saveRem();
      renderReminders();
      let msg = '⏰ ' + t('act_rem') + ': ' + title + ' — ' + fmtDate(at);
      if ('Notification' in window && Notification.permission === 'default') msg += '\n' + t('notif_hint');
      return msg;
    }
    if (c.name === 'save_memory') {
      const text = String(a.text || '').trim().slice(0, 500);
      if (!text) return '⚠️ ' + t('act_bad');
      memories.push({ id: uid(), type: a.type === 'pref' ? 'pref' : 'note', text, ts: Date.now() });
      saveMem();
      renderMemory();
      return '🧠 ' + t('act_mem') + ': ' + text;
    }
    if (c.name === 'add_task') {
      const text = String(a.text || '').trim().slice(0, 200);
      if (!text) return '⚠️ ' + t('act_bad');
      const date = /^\d{4}-\d{2}-\d{2}$/.test(String(a.date || '')) ? a.date : todayStr();
      const time = /^\d{2}:\d{2}$/.test(String(a.time || '')) ? a.time : '';
      tasks.push({ id: uid(), text, time, date, done: false });
      saveTasks();
      renderPlanner();
      return '✅ ' + t('act_task') + ': ' + text + ' (' + date + (time ? ' ' + time : '') + ')';
    }
  } catch (e) { /* fall through */ }
  return '⚠️ ' + t('act_bad');
}

/* ---------- Image creation (v1.2) ---------- */
function genPollinations(prompt) {
  return new Promise((resolve, reject) => {
    if (!navigator.onLine) { reject(new Error(t('err_offline'))); return; }
    const url = 'https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt) +
      '?width=1024&height=1024&nologo=true&seed=' + Math.floor(Math.random() * 1000000);
    const im = new Image();
    const to = setTimeout(() => { im.onload = null; im.onerror = null; reject(new Error(t('img_timeout'))); }, 90000);
    im.onload = () => { clearTimeout(to); resolve(url); };
    im.onerror = () => { clearTimeout(to); reject(new Error(t('img_fail') + ' (Pollinations)')); };
    im.src = url;
  });
}
async function genGeminiImage(prompt) {
  if (!settings.apiKey.trim()) throw new Error(t('no_key'));
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 90000);
  let res;
  try {
    res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(settings.imgModel.trim()) + ':generateContent', {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': settings.apiKey.trim() },
      body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] })
    });
  } catch (e) {
    clearTimeout(timer);
    if (e && e.name === 'AbortError') throw new Error(t('img_timeout'));
    throw new Error(navigator.onLine ? t('err_network') : t('err_offline'));
  }
  clearTimeout(timer);
  let data = null;
  try { data = await res.json(); } catch (e) { /* ignore */ }
  if (!res.ok) {
    const msg = (data && data.error && data.error.message) || '';
    if (res.status === 429 || res.status === 403 || /billing|free tier|quota/i.test(msg)) throw new Error(t('img_paid'));
    if (res.status === 404) throw new Error(t('err_model'));
    throw new Error(t('img_fail') + ' (' + res.status + ') ' + msg.slice(0, 100));
  }
  const parts = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
  for (const p of parts) {
    const inl = p.inlineData || p.inline_data;
    if (inl && inl.data) return 'data:' + (inl.mimeType || inl.mime_type || 'image/png') + ';base64,' + inl.data;
  }
  throw new Error(t('img_fail'));
}
async function makeImage(msg) {
  msg.gen.state = 'loading';
  msg.gen.err = '';
  renderChat();
  try {
    if (settings.imgProvider === 'gemini') {
      imgCache[msg.ts] = await genGeminiImage(msg.gen.prompt);
      delete msg.gen.url;
    } else {
      const url = await genPollinations(msg.gen.prompt);
      imgCache[msg.ts] = url;
      msg.gen.url = url;
    }
    msg.gen.state = 'ready';
  } catch (e) {
    msg.gen.state = 'error';
    msg.gen.err = e.message || t('img_fail');
  }
  saveChat();
  renderChat();
}

async function saveImage(m) {
  const src = imgCache[m.ts] || (m.gen && m.gen.url) || '';
  if (!src) return;
  let blob = null;
  try {
    const r = await fetch(src, { mode: 'cors' });
    if (!r.ok) throw new Error('http ' + r.status);
    blob = await r.blob();
  } catch (e) { blob = null; }
  if (!blob || !/^image\//.test(blob.type)) {
    // Could not fetch the file itself: open the picture so it can be long-pressed and saved.
    toast(t('img_save_manual'), 7000);
    if (!src.startsWith('data:')) window.open(src, '_blank', 'noopener');
    return;
  }
  const ext = blob.type.indexOf('png') >= 0 ? 'png' : blob.type.indexOf('webp') >= 0 ? 'webp' : 'jpg';
  const name = 'matha-mota-' + m.ts + '.' + ext;
  try {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    toast(t('img_saved'), 5000);
    return;
  } catch (e) { /* try the share sheet */ }
  try {
    const file = new File([blob], name, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  toast(t('img_save_manual'), 7000);
}

/* ---------- Photo (v1.1) ---------- */
let pendingImage = null; // { mime, data (base64), url (data URL for preview) }

function renderPreview() {
  const box = $('#imgPreview');
  if (!pendingImage) {
    box.classList.add('hidden');
    $('#imgThumb').removeAttribute('src');
    return;
  }
  $('#imgThumb').src = pendingImage.url;
  box.classList.remove('hidden');
}
function loadImage(file) {
  return new Promise((resolve, reject) => {
    const objUrl = URL.createObjectURL(file);
    const im = new Image();
    im.onload = () => {
      const max = 1280;
      const sc = Math.min(1, max / Math.max(im.width, im.height));
      const w = Math.max(1, Math.round(im.width * sc));
      const h = Math.max(1, Math.round(im.height * sc));
      const cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      cv.getContext('2d').drawImage(im, 0, 0, w, h);
      URL.revokeObjectURL(objUrl);
      const dataUrl = cv.toDataURL('image/jpeg', 0.82);
      resolve({ mime: 'image/jpeg', data: dataUrl.split(',')[1], url: dataUrl });
    };
    im.onerror = () => { URL.revokeObjectURL(objUrl); reject(new Error('image')); };
    im.src = objUrl;
  });
}
async function onPickImage(ev) {
  const file = ev.target.files && ev.target.files[0];
  ev.target.value = '';
  if (!file) return;
  if (!/^image\//.test(file.type)) { toast(t('img_notimg')); return; }
  if (file.size > 20 * 1024 * 1024) { toast(t('img_big')); return; }
  try {
    pendingImage = await loadImage(file);
    renderPreview();
  } catch (e) {
    toast(t('img_err'));
  }
}

async function send(text) {
  text = (text || '').trim();
  const img = pendingImage;
  if (!text && !img) { toast(t('empty_q')); return; }
  if (busy) return;
  if (!settings.apiKey.trim()) {
    $('#chatInput').value = text;
    toast(t('no_key'), 3500);
    showTab('settings');
    return;
  }
  busy = true;
  $('#sendBtn').disabled = true;
  stopSpeak();
  chat.push({ role: 'user', text: text || t('img_default'), hasImage: !!img, ts: Date.now() });
  saveChat();
  renderChat();
  $('#chatInput').value = '';
  autoGrow();
  pendingImage = null;
  renderPreview();
  setState('thinking');
  showTyping();
  try {
    const r = await askGemini(buildContents(img), buildSystem(), true);
    const notes = [];
    let genReq = '';
    r.calls.forEach((c) => {
      if (c.name === 'generate_image') genReq = String((c.args && c.args.prompt) || '').trim().slice(0, 900);
      else notes.push(runAction(c));
    });
    let out = [r.text].concat(notes).filter(Boolean).join('\n\n');
    if (!out && genReq) out = '🎨 ' + t('img_ok');
    if (!out) throw new Error(t('err_empty'));
    const msg = { role: 'model', text: out, ts: Date.now() };
    if (genReq) msg.gen = { prompt: genReq, state: 'loading' };
    chat.push(msg);
    saveChat();
    hideTyping();
    renderChat();
    setState('idle');
    if (settings.autoSpeak) speak(out);
    if (genReq) makeImage(msg);
  } catch (e) {
    chat.pop();
    saveChat();
    hideTyping();
    renderChat();
    $('#chatInput').value = text;
    autoGrow();
    pendingImage = img;
    renderPreview();
    errorBubble(e.message || t('err_generic'));
    setState('idle');
  } finally {
    busy = false;
    $('#sendBtn').disabled = false;
  }
}

function autoGrow() {
  const ta = $('#chatInput');
  ta.style.height = 'auto';
  ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
}
function lastAnswer() {
  for (let i = chat.length - 1; i >= 0; i--) if (chat[i].role !== 'user') return chat[i].text;
  return '';
}
async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
    else {
      const ta = el('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove();
      if (!ok) throw new Error('copy');
    }
    toast(t('copied'));
  } catch (e) { toast(t('copy_fail')); }
}

/* ---------- Voice: speech recognition ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
let listening = false;

function toggleMic() {
  if (!SR) { toast(t('no_sr'), 4000); return; }
  if (listening && rec) { try { rec.stop(); } catch (e) { /* ignore */ } return; }
  stopSpeak();
  let finalText = '';
  try {
    rec = new SR();
    rec.lang = settings.recLang;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onstart = () => { listening = true; setState('listening'); };
    rec.onresult = (ev) => {
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const r = ev.results[i];
        if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript;
      }
      $('#chatInput').value = (finalText + ' ' + interim).trim();
      autoGrow();
    };
    rec.onerror = (ev) => {
      const e = ev.error;
      if (e === 'not-allowed' || e === 'service-not-allowed') toast(t('sr_denied'), 4000);
      else if (e === 'no-speech') toast(t('sr_nospeech'));
      else if (e === 'network') toast(t('sr_network'), 4000);
      else if (e !== 'aborted') toast(t('sr_err') + ': ' + e);
    };
    rec.onend = () => {
      listening = false;
      setState('idle');
      const txt = finalText.trim() || $('#chatInput').value.trim();
      if (txt) send(txt);
    };
    rec.start();
  } catch (e) {
    listening = false;
    setState('idle');
    toast(t('sr_err'));
  }
}

/* ---------- Voice: text to speech ---------- */
let voices = [];
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  voices = speechSynthesis.getVoices() || [];
  const sel = $('#stVoice');
  sel.innerHTML = '';
  const auto = el('option', null, t('default_voice'));
  auto.value = '';
  sel.appendChild(auto);
  const rank = (v) => (/^bn/i.test(v.lang) ? 0 : /^en/i.test(v.lang) ? 1 : 2);
  voices.slice().sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name)).forEach((v) => {
    const o = el('option', null, v.name + ' (' + v.lang + ')');
    o.value = v.voiceURI;
    sel.appendChild(o);
  });
  sel.value = settings.voiceURI || '';
}
const hasBn = (s) => /[\u0980-\u09FF]/.test(s);
let warnedBn = false;
function speak(text) {
  if (!('speechSynthesis' in window)) { toast(t('no_tts')); return; }
  stopSpeak();
  const clean = String(text).replace(/```[\s\S]*?```/g, ' ').replace(/https?:\/\/\S+/g, ' ').replace(/[*`#_>]/g, '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').trim();
  if (!clean) return;
  const u = new SpeechSynthesisUtterance(clean);
  const bn = hasBn(clean);
  let v = null;
  if (settings.voiceURI) v = voices.find((x) => x.voiceURI === settings.voiceURI) || null;
  if (!v) v = voices.find((x) => (bn ? /^bn/i : /^en/i).test(x.lang)) || null;
  if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = bn ? 'bn-BD' : 'en-US'; }
  if (bn && !voices.some((x) => /^bn/i.test(x.lang)) && !warnedBn) { warnedBn = true; toast(t('no_bn_voice'), 6000); }
  u.rate = Number(settings.rate) || 1;
  u.onstart = () => setState('speaking');
  u.onend = () => { if (state === 'speaking') setState('idle'); };
  u.onerror = () => { if (state === 'speaking') setState('idle'); };
  speechSynthesis.speak(u);
}
function stopSpeak() {
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  if (state === 'speaking') setState('idle');
}

/* ---------- Planner ---------- */
function renderPlanner() {
  const date = $('#plDate').value || todayStr();
  const list = tasks.filter((x) => x.date === date).sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'));
  const ul = $('#plList');
  ul.innerHTML = '';
  if (!list.length) ul.appendChild(el('li', 'empty', t('pl_empty')));
  list.forEach((x) => {
    const li = el('li', 'item' + (x.done ? ' done' : ''));
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !!x.done;
    cb.onchange = () => { x.done = cb.checked; saveTasks(); renderPlanner(); };
    const body = el('div', 'grow');
    body.appendChild(el('div', 'title', x.text));
    if (x.time) body.appendChild(el('div', 'sub', '🕒 ' + x.time));
    const del = el('button', 'icon-btn small', '🗑');
    del.type = 'button';
    del.setAttribute('aria-label', t('del'));
    del.onclick = () => { tasks = tasks.filter((y) => y.id !== x.id); saveTasks(); renderPlanner(); };
    li.append(cb, body, del);
    ul.appendChild(li);
  });
  const done = list.filter((x) => x.done).length;
  const pct = list.length ? Math.round((done * 100) / list.length) : 0;
  $('#plBar').style.width = pct + '%';
  $('#plStat').textContent = n(done) + '/' + n(list.length) + ' ' + t('pl_done_of') + ' • ' + n(pct) + '%';
}

/* ---------- Reminders ---------- */
function updateNotif() {
  const s = $('#notifStatus');
  const b = $('#notifBtn');
  if (!('Notification' in window)) { s.textContent = t('notif_unsupported'); b.classList.add('hidden'); return; }
  const p = Notification.permission;
  s.textContent = t('notif_' + p);
  b.classList.toggle('hidden', p !== 'default');
}
function askNotif() {
  if (!('Notification' in window)) return;
  try {
    const r = Notification.requestPermission();
    if (r && r.then) r.then(updateNotif); else updateNotif();
  } catch (e) { updateNotif(); }
}
async function notify(title, body, id) {
  try {
    if ('Notification' in window && Notification.permission === 'granted') {
      const reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : null;
      const opts = { body, icon: 'icon-192.png', badge: 'icon-192.png', vibrate: [200, 100, 200], tag: 'mm-' + id };
      if (reg && reg.showNotification) await reg.showNotification(title, opts);
      else new Notification(title, opts);
    }
  } catch (e) { console.warn('notify failed', e); }
}
function fireReminder(r) {
  const late = Date.now() - r.at > 120000 ? ' (' + t('rm_late') + ')' : '';
  banner('⏰ ' + r.title + late);
  notify(t('rm_due'), r.title + late, r.id);
  if (navigator.vibrate) { try { navigator.vibrate([200, 100, 200]); } catch (e) { /* ignore */ } }
  if (settings.autoSpeak) speak(t('rm_due') + ': ' + r.title);
}
function checkReminders() {
  const now = Date.now();
  let changed = false;
  reminders.forEach((r) => {
    if (!r.done && !r.notified && r.at <= now) { r.notified = true; changed = true; fireReminder(r); }
  });
  if (changed) { saveRem(); renderReminders(); }
}
function renderReminders() {
  const ul = $('#rmList');
  ul.innerHTML = '';
  if (!reminders.length) ul.appendChild(el('li', 'empty', t('rm_empty')));
  const now = Date.now();
  reminders.slice().sort((a, b) => a.at - b.at).forEach((r) => {
    const li = el('li', 'item' + (r.done ? ' done' : ''));
    const body = el('div', 'grow');
    const title = el('div', 'title', r.title);
    let cls = 'badge', label = t('rm_upcoming');
    if (r.done) { cls += ' ok'; label = t('rm_done'); } else if (r.at <= now) { cls += ' due'; label = t('rm_late'); }
    title.appendChild(el('span', cls, label));
    body.append(title, el('div', 'sub', '🕒 ' + fmtDate(r.at)));
    const ok = el('button', 'icon-btn small', r.done ? '↩' : '✔');
    ok.type = 'button';
    ok.onclick = () => { r.done = !r.done; saveRem(); renderReminders(); };
    const del = el('button', 'icon-btn small', '🗑');
    del.type = 'button';
    del.setAttribute('aria-label', t('del'));
    del.onclick = () => { reminders = reminders.filter((y) => y.id !== r.id); saveRem(); renderReminders(); };
    li.append(body, ok, del);
    ul.appendChild(li);
  });
}

/* ---------- Memory ---------- */
function renderMemory() {
  const ul = $('#memList');
  ul.innerHTML = '';
  if (!memories.length) ul.appendChild(el('li', 'empty', t('mem_empty')));
  memories.slice().reverse().forEach((m) => {
    const li = el('li', 'item');
    const body = el('div', 'grow');
    const title = el('div', 'title', m.text);
    title.appendChild(el('span', 'badge', m.type === 'pref' ? t('mem_pref') : t('mem_note')));
    body.append(title, el('div', 'sub', fmtDate(m.ts)));
    const del = el('button', 'icon-btn small', '🗑');
    del.type = 'button';
    del.setAttribute('aria-label', t('del'));
    del.onclick = () => { memories = memories.filter((y) => y.id !== m.id); saveMem(); renderMemory(); };
    li.append(body, del);
    ul.appendChild(li);
  });
}

/* ---------- Phone assistant ---------- */
function cleanNumber(v) {
  const s = String(v || '').replace(/[^\d+]/g, '');
  return s.replace(/\D/g, '').length >= 5 ? s : '';
}
function openUrl(url) {
  const w = window.open(url, '_blank', 'noopener');
  if (!w) location.href = url;
}
function intentUrl(action) { return 'intent://#Intent;action=' + action + ';end'; }

function renderInfo() {
  const box = $('#phInfo');
  const lines = [t('conn') + ': ' + (navigator.onLine ? t('online') : t('offline'))];
  box.textContent = lines.join(' • ');
  if (navigator.getBattery) {
    navigator.getBattery().then((b) => {
      box.textContent = lines.concat(t('battery') + ': ' + n(Math.round(b.level * 100)) + '%').join(' • ');
    }).catch(() => { /* ignore */ });
  }
}
function updateNet() { $('#netDot').classList.toggle('off', !navigator.onLine); }

/* ---------- Install ---------- */
let deferredPrompt = null;
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

/* ---------- Settings UI ---------- */
function loadSettingsUI() {
  $('#stLang').value = settings.lang;
  $('#stTheme').value = settings.theme;
  $('#apiKey').value = settings.apiKey;
  $('#stModel').value = settings.model;
  $('#stImgProv').value = settings.imgProvider;
  $('#stImgModel').value = settings.imgModel;
  $('#stUseMem').checked = !!settings.useMemory;
  $('#stAutoSpeak').checked = !!settings.autoSpeak;
  $('#stRate').value = settings.rate;
  $('#stRateVal').textContent = Number(settings.rate).toFixed(1);
  $('#stRecLang').value = settings.recLang;
}
function renderAll() {
  renderChat(); renderPlanner(); renderReminders(); renderMemory(); renderInfo(); updateNotif();
}

/* ---------- Init ---------- */
function init() {
  captureBn();
  applyTheme();
  loadSettingsUI();
  applyI18n();
  loadVoices();
  if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = loadVoices;
  $('#plDate').value = todayStr();
  $('#rmAt').value = toLocalInput(Date.now() + 10 * 60000);
  renderAll();
  setState('idle');
  updateNet();

  // Navigation
  $$('#nav button').forEach((b) => { b.onclick = () => showTab(b.dataset.tab); });

  // Chat
  $('#sendBtn').onclick = () => send($('#chatInput').value);
  $('#micBtn').onclick = toggleMic;
  $('#imgBtn').onclick = () => $('#imgInput').click();
  $('#imgInput').addEventListener('change', onPickImage);
  $('#imgRemove').onclick = () => { pendingImage = null; renderPreview(); };
  $('#stopBtn').onclick = stopSpeak;
  $('#chatInput').addEventListener('input', autoGrow);
  $('#messages').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-act]');
    if (!b) return;
    const m = chat[Number(b.dataset.i)];
    if (!m) return;
    if (b.dataset.act === 'speak') speak(m.text);
    if (b.dataset.act === 'copy') copyText(m.text);
    if (b.dataset.act === 'regen' && m.gen) makeImage(m);
    if (b.dataset.act === 'save' && m.gen) saveImage(m);
  });

  // Planner
  $('#plDate').onchange = renderPlanner;
  $('#plForm').onsubmit = (ev) => {
    ev.preventDefault();
    const text = $('#plText').value.trim();
    if (!text) return;
    tasks.push({ id: uid(), text, time: $('#plTime').value || '', date: $('#plDate').value || todayStr(), done: false });
    saveTasks();
    $('#plText').value = '';
    $('#plTime').value = '';
    renderPlanner();
  };

  // Reminders
  $('#notifBtn').onclick = askNotif;
  $('#rmForm').onsubmit = (ev) => {
    ev.preventDefault();
    const title = $('#rmText').value.trim();
    const at = new Date($('#rmAt').value).getTime();
    if (!title || isNaN(at)) return;
    if (at <= Date.now()) { toast(t('rm_past')); return; }
    reminders.push({ id: uid(), title, at, done: false, notified: false });
    saveRem();
    $('#rmText').value = '';
    $('#rmAt').value = toLocalInput(Date.now() + 10 * 60000);
    renderReminders();
    toast(t('rm_added'));
    if ('Notification' in window && Notification.permission === 'default') askNotif();
  };

  // Memory
  $('#memForm').onsubmit = (ev) => {
    ev.preventDefault();
    const text = $('#memText').value.trim();
    if (!text) return;
    memories.push({ id: uid(), type: $('#memType').value, text, ts: Date.now() });
    saveMem();
    $('#memText').value = '';
    renderMemory();
    toast(t('mem_saved'));
  };
  $('#memClear').onclick = () => {
    if (!memories.length) return;
    if (confirm(t('confirm_mem'))) { memories = []; saveMem(); renderMemory(); toast(t('cleared')); }
  };

  // Phone
  const num = () => { const v = cleanNumber($('#phNum').value); if (!v) toast(t('bad_number')); return v; };
  $('#phCall').onclick = () => { const v = num(); if (v) location.href = 'tel:' + v; };
  $('#phSms').onclick = () => { const v = num(); if (v) location.href = 'sms:' + v; };
  $('#phWa').onclick = () => {
    const v = num();
    if (!v) return;
    let d = v.replace(/\D/g, '');
    if (d.length === 11 && d.startsWith('0')) d = '880' + d.slice(1); // Bangladesh local format
    openUrl('https://wa.me/' + d);
  };
  const q = () => { const v = $('#phQ').value.trim(); if (!v) toast(t('empty_q')); return encodeURIComponent(v); };
  $('#phGoogle').onclick = () => { const v = q(); if (v) openUrl('https://www.google.com/search?q=' + v); };
  $('#phYt').onclick = () => { const v = q(); if (v) openUrl('https://www.youtube.com/results?search_query=' + v); };
  $('#phMaps').onclick = () => { const v = q(); if (v) openUrl('https://www.google.com/maps/search/?api=1&query=' + v); };
  $('#phMailBtn').onclick = () => {
    const v = $('#phMail').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { toast(t('bad_mail')); return; }
    location.href = 'mailto:' + v;
  };
  $('#phSettings').onclick = () => { location.href = intentUrl('android.settings.SETTINGS'); };
  $('#phAlarm').onclick = () => { location.href = intentUrl('android.intent.action.SHOW_ALARMS'); };
  $('#phStore').onclick = () => { openUrl('https://play.google.com/store'); };
  $('#phShare').onclick = async () => {
    const a = lastAnswer();
    if (!a) { toast(t('share_none')); return; }
    if (navigator.share) {
      try { await navigator.share({ title: 'MATHA MOTA AI', text: a }); } catch (e) { if (e && e.name !== 'AbortError') toast(t('share_fail')); }
    } else copyText(a);
  };
  $('#phCopy').onclick = () => { const a = lastAnswer(); if (!a) toast(t('share_none')); else copyText(a); };

  // Settings
  $('#stLang').onchange = (e) => {
    settings.lang = e.target.value;
    settings.recLang = settings.lang === 'bn' ? 'bn-BD' : 'en-US';
    $('#stRecLang').value = settings.recLang;
    saveSettings(); applyI18n(); loadVoices(); renderAll();
  };
  $('#stTheme').onchange = (e) => { settings.theme = e.target.value; saveSettings(); applyTheme(); };
  $('#apiKey').oninput = (e) => { settings.apiKey = e.target.value.trim(); saveSettings(); };
  $('#keyToggle').onclick = () => { const i = $('#apiKey'); i.type = i.type === 'password' ? 'text' : 'password'; };
  $('#stModel').oninput = (e) => { settings.model = e.target.value.trim() || DEFAULTS.model; saveSettings(); };
  $('#stImgProv').onchange = (e) => { settings.imgProvider = e.target.value; saveSettings(); };
  $('#stImgModel').oninput = (e) => { settings.imgModel = e.target.value.trim() || DEFAULTS.imgModel; saveSettings(); };
  $('#stUseMem').onchange = (e) => { settings.useMemory = e.target.checked; saveSettings(); };
  $('#stAutoSpeak').onchange = (e) => { settings.autoSpeak = e.target.checked; saveSettings(); };
  $('#stRate').oninput = (e) => { settings.rate = Number(e.target.value); $('#stRateVal').textContent = settings.rate.toFixed(1); saveSettings(); };
  $('#stRecLang').onchange = (e) => { settings.recLang = e.target.value; saveSettings(); };
  $('#stVoice').onchange = (e) => { settings.voiceURI = e.target.value; saveSettings(); speak(settings.lang === 'bn' ? 'আমি MATHA MOTA AI' : 'I am MATHA MOTA AI'); };
  $('#testKey').onclick = async () => {
    const btn = $('#testKey');
    if (!settings.apiKey.trim()) { toast(t('no_key')); return; }
    btn.disabled = true;
    try {
      await askGemini([{ role: 'user', parts: [{ text: 'Reply with the single word: OK' }] }], 'You are a connection test.');
      toast(t('key_ok'), 3500);
    } catch (e) { toast(e.message, 5000); }
    btn.disabled = false;
  };
  $('#clearChat').onclick = () => {
    if (confirm(t('confirm_chat'))) { chat = []; saveChat(); renderChat(); toast(t('cleared')); }
  };
  $('#clearAll').onclick = () => {
    if (!confirm(t('confirm_all'))) return;
    try { ['mm_settings', 'mm_chat', 'mm_memories', 'mm_reminders', 'mm_tasks'].forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
    location.reload();
  };
  $('#installBtn').onclick = async () => {
    if (isStandalone()) { toast(t('already_installed')); return; }
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch (e) { /* ignore */ }
      deferredPrompt = null;
    } else toast(t('install_manual'), 6000);
  };

  // Global events
  window.addEventListener('appinstalled', () => toast(t('installed')));
  window.addEventListener('online', () => { updateNet(); renderInfo(); });
  window.addEventListener('offline', () => { updateNet(); renderInfo(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkReminders(); });
  setInterval(checkReminders, 10000);
  checkReminders();

  // Service worker (needs https; works on GitHub Pages)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch((e) => console.warn('SW failed', e));
    });
  }
}

window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; });
document.addEventListener('DOMContentLoaded', init);
