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
    img_default: 'এই ছবিটা ভালোভাবে দেখে সহজ বাংলায় সবকিছু বুঝিয়ে বলো', img_err: 'ছবি খোলা যায়নি', img_big: 'ছবি অনেক বড় (সর্বোচ্চ ২০ MB)', img_notimg: 'শুধু ছবি বাছুন', img_sent: 'ছবি',
    chip5: 'একটি পাহাড়ের উপর সূর্যোদয়ের ছবি বানাও', chip6: 'কাল সকাল ৮টায় ওষুধ খেতে মনে করাও',
    act_bad: 'কাজটি করা যায়নি (তথ্য অসম্পূর্ণ)', act_rem: 'রিমাইন্ডার সেট করেছি', act_mem: 'স্মৃতিতে সেভ করেছি', act_task: 'প্ল্যানারে যোগ করেছি',
    notif_hint: 'নোটিফিকেশন পেতে রিমাইন্ডার ট্যাবে "অনুমতি দিন" চাপুন।',
    img_ok: 'ঠিক আছে, ছবিটা বানাচ্ছি।', img_making: 'ছবি বানাচ্ছি… (১৫-৯০ সেকেন্ড লাগতে পারে)', img_save: 'সেভ', img_regen: '🔄 ছবিটা আবার বানাও',
    img_err_load: 'ছবি লোড হয়নি', img_paid: 'Gemini-র ছবি বানানো বিনামূল্যে নেই (বিলিং লাগে)। সেটিংসে "বিনামূল্যে" সেবা বেছে নিন।',
    img_timeout: 'ছবি বানাতে বেশি সময় লাগছে। আবার চেষ্টা করুন।', img_fail: 'ছবি বানানো যায়নি',
    img_saved: 'ডাউনলোড হয়েছে — ফোনের Downloads ফোল্ডারে দেখুন',
    img_save_manual: 'নিজে নিজে সেভ হয়নি। খোলা ছবিতে আঙুল চেপে ধরে "ছবি ডাউনলোড করুন" চাপুন।',
    hf_off_label: '👂 হ্যান্ডস-ফ্রি চালু করুন', hf_on_label: '👂 শুনছি… "মাথা মোটা" বলুন (বন্ধ করতে চাপুন)',
    hf_on: 'হ্যান্ডস-ফ্রি চালু। স্ক্রিন জ্বলে থাকবে।', hf_stopped: 'হ্যান্ডস-ফ্রি বন্ধ', hf_yes: 'জি, বলুন',
    hf_nowake: 'স্ক্রিন জ্বলে রাখা যায়নি। ফোনের স্ক্রিন টাইমআউট বাড়িয়ে নিন।',
    vd_none: 'আগে অন্তত একটা ছবি যোগ করুন', vd_unsupported: 'এই ব্রাউজারে ভিডিও বানানো সম্ভব নয়। Chrome আপডেট করুন।',
    vd_noaudio: 'অডিও যোগ করা যায়নি, ভিডিও নীরব হবে', vd_cors: 'এই ছবিটা ভিডিওতে ব্যবহার করা যায়নি। ছবিটা সেভ করে গ্যালারি থেকে যোগ করুন।',
    vd_max: 'সর্বোচ্চ ১২টা ছবি', vd_rendering: 'ভিডিও বানানো হচ্ছে… অ্যাপ থেকে বের হবেন না', vd_done: 'ভিডিও তৈরি হয়েছে 🎉',
    vd_cancelled: 'বাতিল করা হয়েছে', vd_stop: '⏹ বাতিল করুন', vd_make: '🎬 ভিডিও বানাও', vd_empty: 'কোনো ছবি যোগ করা হয়নি',
    vd_sec: 'সেকেন্ড', vd_audio_remove: 'সরাও', vd_saved: 'ভিডিও ডাউনলোড হয়েছে — ফোনের Downloads ফোল্ডারে দেখুন',
    vd_fail: 'ভিডিও বানানো যায়নি', vd_cap_ph: 'এই ছবির নিচে লেখা (ঐচ্ছিক)', vd_gen_wait: 'ছবি বানাচ্ছি…',
    cv_untitled: 'নতুন চ্যাট', cv_msgs: 'টি বার্তা', cv_none: 'কোনো চ্যাট পাওয়া যায়নি', cv_busy: 'উত্তর আসা পর্যন্ত অপেক্ষা করুন', confirm_conv_del: 'এই চ্যাটটা মুছে ফেলবেন?',
    rm_snooze: '💤 ১০ মিনিট পরে', rm_snoozed: 'রিমাইন্ডার ১০ মিনিট পরে আবার আসবে', rp_label_daily: '🔁 প্রতিদিন', rp_label_weekly: '🔁 প্রতি সপ্তাহে',
    file_big: 'ফাইল অনেক বড় (সর্বোচ্চ ১০ MB)', file_err: 'ফাইল পড়া যায়নি', file_default: 'এই ফাইলটা ভালোভাবে পড়ে সহজ বাংলায় সবকিছু বুঝিয়ে বলো: সারাংশ, মূল পয়েন্ট ও গুরুত্বপূর্ণ তথ্য।',
    ex_empty: 'এই দিনে কোনো খরচ নেই', ex_day: 'এই দিনের খরচ', ex_month: 'এই মাসের খরচ', act_exp: 'খরচ লিখে রেখেছি',
    dc_title: '📅 আজকের সারাংশ', dc_tasks: 'আজকের কাজ সম্পন্ন', dc_rem: 'আজকের রিমাইন্ডার', dc_none_rem: 'আজ আর কোনো রিমাইন্ডার নেই', dc_exp: 'আজকের খরচ', dc_weather: '🌤 আবহাওয়া দেখুন',
    w_denied: 'লোকেশনের অনুমতি দিন (Chrome → সাইট সেটিংস)', w_fail: 'আবহাওয়া আনা যায়নি', w_nocity: 'শহর খুঁজে পাওয়া যায়নি', w_rain: 'বৃষ্টির সম্ভাবনা', w_today: 'আজ', w_here: 'আপনার এলাকা',
    vd_story_wait: 'গল্প সাজাচ্ছি…', vd_story_img: 'ছবি', vd_story_fail: 'গল্প বানানো যায়নি, আবার চেষ্টা করুন', vd_story_done: 'দৃশ্য তৈরি হয়েছে। লেখা ঠিক করে "ভিডিও বানাও" চাপুন।',
    bk_done: 'ব্যাকআপ ফাইল নামানো হয়েছে — ফোনের Downloads ফোল্ডারে দেখুন', bk_bad: 'এটা সঠিক ব্যাকআপ ফাইল নয়', bk_confirm: 'বর্তমান সব ডেটা ব্যাকআপের ডেটা দিয়ে বদলে যাবে। এগিয়ে যাবেন?', bk_restored: 'ডেটা ফিরে এসেছে',
    aud_unsupported: 'এই অডিও ফরম্যাট চলে না। MP3, M4A, WAV, AAC, OGG বা FLAC ব্যবহার করুন।', aud_big: 'অডিও অনেক বড় (সর্বোচ্চ প্রায় ১৪ MB)। ছোট করে কেটে দিন।',
    aud_default: 'এই অডিওটা মন দিয়ে শুনে সবকিছু সহজ বাংলায় বুঝিয়ে বলো: কী বিষয়ে কথা, মূল পয়েন্ট ও দরকারি তথ্য।',
    vid_default: 'এই ভিডিওটা ভালোভাবে বিশ্লেষণ করে সহজ বাংলায় সবকিছু বুঝিয়ে বলো: কী ঘটছে, কী বলা হচ্ছে ও মূল পয়েন্ট।',
    file_unsupported: 'এই ফাইল চলে না। PDF, ছবি, অডিও, ভিডিও বা টেক্সট ফাইল দিন।', file_reading: 'ফাইল পড়ছি…',
    vd_decode: 'এই ভিডিও থেকে ছবি তোলা যায়নি। অন্য ফরম্যাট (MP4) চেষ্টা করুন।', vd_sampling: 'ভিডিও বড়, তাই এর থেকে ১২টি ছবি তুলে দেখছি (আওয়াজ ছাড়া)…',
    pdf_making: 'PDF বানাচ্ছি…', pdf_saved: 'PDF নামানো হয়েছে — ফোনের Downloads ফোল্ডারে দেখুন', pdf_fail: 'PDF বানানো যায়নি', pdf_btn: '⬇ PDF নামান', pdf_made: 'PDF তৈরি হয়েছে', pdf_page: 'পৃষ্ঠা', pdf_default_title: 'MATHA MOTA AI-এর নথি'
  },
  en: {
    nav_chat: 'Chat', nav_planner: 'Planner', nav_reminders: 'Remind', nav_memory: 'Memory', nav_phone: 'Phone', nav_settings: 'Settings',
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
    img_default: 'Look at this picture carefully and explain everything in simple language', img_err: 'Could not open the photo', img_big: 'Photo is too large (max 20 MB)', img_notimg: 'Please pick an image', img_sent: 'Photo',
    chip5: 'Create a picture of a sunrise over a mountain', chip6: 'Remind me tomorrow at 8 AM to take my medicine',
    act_bad: 'Could not do that (missing details)', act_rem: 'Reminder set', act_mem: 'Saved to memory', act_task: 'Added to planner',
    notif_hint: 'To get notifications, tap "Allow" in the Reminders tab.',
    img_ok: 'OK, creating the picture.', img_making: 'Creating the picture… (15-90 seconds)', img_save: 'Save', img_regen: '🔄 Create it again',
    img_err_load: 'Picture failed to load', img_paid: 'Gemini image generation is not free (billing required). Choose the free service in Settings.',
    img_timeout: 'Picture is taking too long. Try again.', img_fail: 'Could not create the picture',
    img_saved: 'Downloaded — check your phone\'s Downloads folder',
    img_save_manual: 'Could not save automatically. Press and hold the opened picture and tap "Download image".',
    hf_off_label: '👂 Turn on hands-free', hf_on_label: '👂 Listening… say "matha mota" (tap to stop)',
    hf_on: 'Hands-free is on. The screen will stay awake.', hf_stopped: 'Hands-free is off', hf_yes: 'Yes, go ahead',
    hf_nowake: 'Could not keep the screen awake. Increase your phone screen timeout.',
    vd_none: 'Add at least one picture first', vd_unsupported: 'Video creation is not supported in this browser. Update Chrome.',
    vd_noaudio: 'Could not add the audio, the video will be silent', vd_cors: 'This picture cannot be used in the video. Save it and add it from your gallery.',
    vd_max: 'Maximum 12 pictures', vd_rendering: 'Creating the video… do not leave the app', vd_done: 'Video is ready 🎉',
    vd_cancelled: 'Cancelled', vd_stop: '⏹ Cancel', vd_make: '🎬 Make video', vd_empty: 'No pictures added',
    vd_sec: 'sec', vd_audio_remove: 'Remove', vd_saved: 'Video downloaded — check your phone\'s Downloads folder',
    vd_fail: 'Could not create the video', vd_cap_ph: 'Caption for this picture (optional)', vd_gen_wait: 'Creating picture…',
    cv_untitled: 'New chat', cv_msgs: 'messages', cv_none: 'No chats found', cv_busy: 'Please wait for the answer', confirm_conv_del: 'Delete this chat?',
    rm_snooze: '💤 In 10 minutes', rm_snoozed: 'Reminder will come again in 10 minutes', rp_label_daily: '🔁 Daily', rp_label_weekly: '🔁 Weekly',
    file_big: 'File is too large (max 10 MB)', file_err: 'Could not read the file', file_default: 'Read this file carefully and explain everything in simple language: summary, key points and important details.',
    ex_empty: 'No expenses on this day', ex_day: 'This day', ex_month: 'This month', act_exp: 'Expense recorded',
    dc_title: '📅 Today\'s summary', dc_tasks: 'Tasks done today', dc_rem: 'Reminders today', dc_none_rem: 'No more reminders today', dc_exp: 'Spent today', dc_weather: '🌤 Show weather',
    w_denied: 'Please allow location (Chrome → Site settings)', w_fail: 'Could not get the weather', w_nocity: 'City not found', w_rain: 'rain chance', w_today: 'today', w_here: 'Your area',
    vd_story_wait: 'Writing the story…', vd_story_img: 'Picture', vd_story_fail: 'Could not create the story, try again', vd_story_done: 'Scenes are ready. Edit the captions, then tap "Make video".',
    bk_done: 'Backup file downloaded — check your phone\'s Downloads folder', bk_bad: 'This is not a valid backup file', bk_confirm: 'All current data will be replaced by the backup. Continue?', bk_restored: 'Data restored',
    cv_title: 'Your chats', cv_search_ph: 'Search…', cv_new: '➕ New chat', cv_open: '📂 Chats',
    rm_repeat_label: 'Repeat', rp_none: 'Once', rp_daily: 'Every day', rp_weekly: 'Every week',
    ex_title: '💰 Expenses', ex_amt_ph: 'Amount', ex_note_ph: 'What for?', ex_add: 'Add expense',
    vd_story_label: '📖 Full slideshow from a story or topic', vd_story_ph: 'e.g. A village boy\'s dream', vd_story_btn: '✨ Create scenes and pictures',
    aud_unsupported: 'This audio format is not supported. Use MP3, M4A, WAV, AAC, OGG or FLAC.', aud_big: 'Audio is too large (about 14 MB max). Please trim it.',
    aud_default: 'Listen to this audio carefully and explain everything in simple language: what it is about, the key points and useful details.',
    vid_default: 'Analyse this video carefully and explain everything in simple language: what happens, what is said and the key points.',
    file_unsupported: 'This file is not supported. Use a PDF, image, audio, video or text file.', file_reading: 'Reading the file…',
    vd_decode: 'Could not take pictures from this video. Try another format (MP4).', vd_sampling: 'The video is large, so I am taking 12 pictures from it (no sound)…',
    pdf_making: 'Creating the PDF…', pdf_saved: 'PDF downloaded — check your phone\'s Downloads folder', pdf_fail: 'Could not create the PDF', pdf_btn: '⬇ Download PDF', pdf_made: 'PDF is ready', pdf_page: 'Page', pdf_default_title: 'MATHA MOTA AI document',
    bk_title: 'Backup', bk_withkey: 'Include API key in backup', bk_export: '💾 Back up', bk_import: '📥 Restore',
    bk_hint: 'Chats, memory, reminders, planner and expenses are saved in one file. If you include the API key, do not share the file. After changing phones or clearing Chrome data you can restore everything from this file.',
    nav_video: 'Video', vd_title: 'Slideshow Video', vd_add_photo: '🖼️ Pictures from gallery', vd_add_audio: '🎵 Add music / voice',
    vd_ai_label: 'Create a picture with AI and add it', vd_ai_ph: 'e.g. sunset on a village river', vd_gen: '🎨 Create picture and add',
    vd_size_label: 'Video size', vd_size_p: 'Tall 9:16 (Reels / Shorts)', vd_size_l: 'Wide 16:9 (YouTube)', vd_size_s: 'Square 1:1',
    vd_dur_label: 'Time per picture', vd_d3: '3 seconds', vd_d4: '4 seconds', vd_d5: '5 seconds', vd_d6: '6 seconds',
    vd_zoom: 'Slow zoom effect', vd_sync: 'Match slide timing to the music length', vd_save: '⬇ Save video',
    vd_hint: 'Note: the video is made on your phone in real time, so a 20-second video takes 20 seconds. Do not leave the app while it is being made; the screen stays on. Pictures and music are cleared when you close the app, so save the video as soon as it is made. This is a slideshow of pictures and text, not an AI-drawn movie.',
    st_wake: 'Wake word (hands-free)', st_wakehint: 'Hands-free uses a lot of battery and sends audio to Google servers for recognition. Android Chrome may make a beep each time it starts listening.',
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
  imgProvider: 'pollinations', imgModel: 'gemini-3.1-flash-lite-image', wakeWord: 'মাথা মোটা'
};
let settings = Object.assign({}, DEFAULTS, LS.get('mm_settings', {}));
let chat = [];
let convs = LS.get('mm_convs', null);
let curConv = LS.get('mm_cur', '');
let expenses = LS.get('mm_exp', []);
let memories = LS.get('mm_memories', []);
let reminders = LS.get('mm_reminders', []);
let tasks = LS.get('mm_tasks', []);
if (!Array.isArray(chat)) chat = [];
if (!Array.isArray(memories)) memories = [];
if (!Array.isArray(reminders)) reminders = [];
if (!Array.isArray(tasks)) tasks = [];
if (!Array.isArray(expenses)) expenses = [];
initConvs();
chat.forEach((m) => { if (m && m.gen && m.gen.state === 'loading') { m.gen.state = 'error'; m.gen.err = ''; } });

const saveSettings = () => LS.set('mm_settings', settings);
const saveChat = () => {
  if (chat.length > 100) chat = chat.slice(-100);
  LS.set('mm_conv_' + curConv, chat);
  const c = convs.find((x) => x.id === curConv);
  if (c) { c.ts = Date.now(); if (!c.title) c.title = titleOf(chat); LS.set('mm_convs', convs); }
};
const saveMem = () => LS.set('mm_memories', memories);
const saveRem = () => LS.set('mm_reminders', reminders);
const saveTasks = () => LS.set('mm_tasks', tasks);
const saveExp = () => LS.set('mm_exp', expenses);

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
let bannerTimer = null;
function banner(msg, r) {
  const b = $('#banner');
  b.innerHTML = '';
  b.appendChild(el('div', null, msg));
  if (r) {
    const sn = el('button', 'btn small', t('rm_snooze'));
    sn.type = 'button';
    sn.onclick = (ev) => { ev.stopPropagation(); snoozeReminder(r); b.classList.add('hidden'); };
    b.appendChild(sn);
  }
  b.classList.remove('hidden');
  b.onclick = () => b.classList.add('hidden');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => b.classList.add('hidden'), 30000);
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
  updateHfUi();
  updateVdUi();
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
  if (name === 'video') renderVideoList();
}

/* ---------- Conversations + backup (v1.4) ---------- */
function titleOf(msgs) {
  const m = (msgs || []).find((x) => x && x.role === 'user');
  return m ? String(m.text || '').replace(/\s+/g, ' ').trim().slice(0, 40) : '';
}
function lsKeys() {
  const out = [];
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k) out.push(k); } } catch (e) { /* ignore */ }
  return out;
}
function lsRemove(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
function loadConv(id) {
  const m = LS.get('mm_conv_' + id, []);
  const arr = Array.isArray(m) ? m : [];
  arr.forEach((x) => { if (x && x.gen && x.gen.state === 'loading') { x.gen.state = 'error'; x.gen.err = ''; } });
  return arr;
}
function initConvs() {
  if (!Array.isArray(convs)) convs = [];
  if (!convs.length) {
    const old = LS.get('mm_chat', []);
    const id = uid();
    const msgs = Array.isArray(old) ? old : [];
    convs = [{ id, title: titleOf(msgs), ts: Date.now() }];
    curConv = id;
    LS.set('mm_conv_' + id, msgs);
    LS.set('mm_convs', convs);
    LS.set('mm_cur', curConv);
    lsRemove('mm_chat');
  }
  if (!convs.some((c) => c.id === curConv)) { curConv = convs[0].id; LS.set('mm_cur', curConv); }
  chat = loadConv(curConv);
}
function convMatches(title, msgs, q) {
  if (!q) return true;
  const hay = (String(title || '') + ' ' + (msgs || []).map((m) => (m && m.text) || '').join(' ')).toLowerCase();
  return hay.indexOf(String(q).toLowerCase()) >= 0;
}
function newConv() {
  if (busy) { toast(t('cv_busy')); return; }
  stopSpeak();
  if (!chat.length) { closeConvPanel(); renderChat(); return; }
  saveChat();
  const id = uid();
  convs.unshift({ id, title: '', ts: Date.now() });
  curConv = id;
  chat = [];
  LS.set('mm_conv_' + id, chat);
  LS.set('mm_convs', convs);
  LS.set('mm_cur', curConv);
  closeConvPanel();
  showTab('chat');
  renderChat();
}
function switchConv(id) {
  if (busy) { toast(t('cv_busy')); return; }
  if (id === curConv) { closeConvPanel(); return; }
  stopSpeak();
  const dropEmpty = !chat.length ? curConv : '';
  saveChat();
  if (dropEmpty) { convs = convs.filter((c) => c.id !== dropEmpty); lsRemove('mm_conv_' + dropEmpty); }
  curConv = id;
  chat = loadConv(id);
  LS.set('mm_convs', convs);
  LS.set('mm_cur', curConv);
  closeConvPanel();
  showTab('chat');
  renderChat();
}
function deleteConv(id) {
  if (busy) { toast(t('cv_busy')); return; }
  if (!confirm(t('confirm_conv_del'))) return;
  lsRemove('mm_conv_' + id);
  convs = convs.filter((c) => c.id !== id);
  if (!convs.length) {
    const nid = uid();
    convs = [{ id: nid, title: '', ts: Date.now() }];
    LS.set('mm_conv_' + nid, []);
  }
  if (id === curConv || !convs.some((c) => c.id === curConv)) { curConv = convs[0].id; chat = loadConv(curConv); renderChat(); }
  LS.set('mm_convs', convs);
  LS.set('mm_cur', curConv);
  renderConvList();
}
function openConvPanel() {
  $('#convPanel').classList.remove('hidden');
  $('#cvSearch').value = '';
  renderConvList();
}
function closeConvPanel() { $('#convPanel').classList.add('hidden'); }
function renderConvList() {
  const q = ($('#cvSearch').value || '').trim();
  const ul = $('#cvList');
  ul.innerHTML = '';
  let shown = 0;
  convs.slice().sort((a, b) => b.ts - a.ts).forEach((c) => {
    const msgs = c.id === curConv ? chat : loadConv(c.id);
    if (!convMatches(c.title, msgs, q)) return;
    shown++;
    const li = el('li', 'item' + (c.id === curConv ? ' cv-current' : ''));
    const body = el('div', 'grow');
    body.style.cursor = 'pointer';
    body.appendChild(el('div', 'title', c.title || t('cv_untitled')));
    body.appendChild(el('div', 'sub', fmtDate(c.ts) + ' • ' + n(msgs.length) + ' ' + t('cv_msgs')));
    body.onclick = () => switchConv(c.id);
    const del = el('button', 'icon-btn small', '🗑');
    del.type = 'button';
    del.setAttribute('aria-label', t('del'));
    del.onclick = () => deleteConv(c.id);
    li.append(body, del);
    ul.appendChild(li);
  });
  if (!shown) ul.appendChild(el('li', 'empty', t('cv_none')));
}

function buildBackup(withKey) {
  saveChat();
  const st = Object.assign({}, settings);
  if (!withKey) delete st.apiKey;
  return {
    app: 'matha-mota-ai', version: '1.4', exported: new Date().toISOString(),
    settings: st, memories, reminders, tasks, expenses, cur: curConv,
    convs: convs.map((c) => ({ id: c.id, title: c.title, ts: c.ts, messages: c.id === curConv ? chat : loadConv(c.id) }))
  };
}
function restoreBackup(b) {
  if (!b || b.app !== 'matha-mota-ai') throw new Error(t('bk_bad'));
  const arr = (x) => (Array.isArray(x) ? x : []);
  lsKeys().filter((k) => k.indexOf('mm_conv_') === 0).forEach(lsRemove);
  const st = Object.assign({}, DEFAULTS, b.settings || {});
  if (!st.apiKey) st.apiKey = settings.apiKey;
  LS.set('mm_settings', st);
  LS.set('mm_memories', arr(b.memories));
  LS.set('mm_reminders', arr(b.reminders));
  LS.set('mm_tasks', arr(b.tasks));
  LS.set('mm_exp', arr(b.expenses));
  const clean = (x) => String(x).replace(/[^\w-]/g, '');
  const cl = arr(b.convs).filter((c) => c && c.id && clean(c.id));
  const list = cl.map((c) => ({ id: clean(c.id), title: String(c.title || ''), ts: Number(c.ts) || Date.now() }));
  cl.forEach((c) => LS.set('mm_conv_' + clean(c.id), arr(c.messages)));
  LS.set('mm_convs', list);
  LS.set('mm_cur', list.some((c) => c.id === clean(b.cur || '')) ? clean(b.cur) : (list[0] ? list[0].id : ''));
}
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
function exportBackup() {
  try {
    const data = buildBackup($('#bkKey').checked);
    downloadBlob(new Blob([JSON.stringify(data)], { type: 'application/json' }), 'matha-mota-backup-' + todayStr() + '.json');
    toast(t('bk_done'), 5000);
  } catch (e) { toast(t('err_generic')); }
}
async function importBackupFile(ev) {
  const f = ev.target.files && ev.target.files[0];
  ev.target.value = '';
  if (!f) return;
  try {
    const obj = JSON.parse(await f.text());
    if (!obj || obj.app !== 'matha-mota-ai') { toast(t('bk_bad'), 4000); return; }
    if (!confirm(t('bk_confirm'))) return;
    restoreBackup(obj);
    toast(t('bk_restored'), 3000);
    setTimeout(() => location.reload(), 900);
  } catch (e) { toast(t('bk_bad'), 4000); }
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
    box.appendChild(dailyCard());
  }
  chat.forEach((m, i) => {
    const d = el('div', 'msg ' + (m.role === 'user' ? 'user' : 'ai'));
    d.innerHTML = fmt((m.attach ? m.attach + ' ' : (m.hasImage ? '📷 ' : '')) + m.text);
    if (m.role !== 'user') {
      if (m.gen) d.appendChild(genBlock(m, i));
      if (m.doc) {
        const db = el('div', 'doc-box');
        const dbtn = el('button', 'btn small', t('pdf_btn') + ': ' + m.doc.title);
        dbtn.type = 'button'; dbtn.dataset.act = 'doc'; dbtn.dataset.i = i;
        db.appendChild(dbtn);
        d.appendChild(db);
      }
      const a = el('div', 'msg-actions');
      const sp = el('button', null, '🔊'); sp.type = 'button'; sp.dataset.act = 'speak'; sp.dataset.i = i;
      const cp = el('button', null, '📋'); cp.type = 'button'; cp.dataset.act = 'copy'; cp.dataset.i = i;
      const pf = el('button', null, '📄'); pf.type = 'button'; pf.dataset.act = 'pdf'; pf.dataset.i = i;
      a.append(sp, cp, pf);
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
    'Call add_expense when the user says they spent money. Call get_weather when the user asks about the weather (pass city only if they name a place). You may set repeat to daily or weekly on create_reminder when the user asks for a repeating reminder. ' +
    'Call create_pdf when the user asks for a PDF or any document, report, letter or CV to download; write the complete document text in content. ' +
    'When the user sends a PDF, image, audio or video, analyse it carefully and explain everything clearly in simple language: a summary, the key points and important details; for audio say what is spoken, for video describe what happens. ' +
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
  if (img && list.length) {
    const last = list[list.length - 1];
    if (img.kind === 'text') last.parts.push({ text: '[' + (img.name || 'file') + ']\n' + img.text });
    else if (img.kind === 'frames') {
      img.frames.forEach((f) => last.parts.push({ inlineData: { mimeType: f.mime, data: f.data } }));
      last.parts.push({ text: 'The ' + img.frames.length + ' pictures above are frames sampled evenly from one video (about ' + Math.round(img.duration || 0) + ' seconds long, at ' +
        img.frames.map((f) => fmtClock(f.t)).join(', ') + '). You cannot hear its sound. Analyse the video from these frames in order.' });
    }
    else last.parts.push({ inlineData: { mimeType: img.mime, data: img.data } });
  }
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

TOOLS[0].functionDeclarations[0].parameters.properties.repeat = {
  type: 'string', enum: ['none', 'daily', 'weekly'], description: 'How often the reminder repeats; use none unless the user asks for a repeating reminder'
};
TOOLS[0].functionDeclarations.push(
  {
    name: 'add_expense',
    description: 'Record money the user spent (amount in Bangladeshi taka unless they say otherwise).',
    parameters: {
      type: 'object',
      properties: {
        amount: { type: 'number', description: 'Amount spent' },
        note: { type: 'string', description: 'What it was spent on, in the user\'s language' }
      },
      required: ['amount']
    }
  },
  {
    name: 'get_weather',
    description: 'Get the current weather and today\'s forecast. Pass city only if the user names a place; leave it empty to use the user\'s current location.',
    parameters: { type: 'object', properties: { city: { type: 'string', description: 'City name in English, optional' } } }
  }
);

TOOLS[0].functionDeclarations.push({
  name: 'create_pdf',
  description: 'Create a PDF document for the user to download. Use when the user asks for a PDF, report, letter, CV, notes, essay or any document file. Write the complete document in content.',
  parameters: {
    type: 'object',
    properties: {
      title: { type: 'string', description: 'Document title in the user\'s language' },
      content: { type: 'string', description: 'Full document text. Use simple formatting only: "# " heading, "## " subheading, "- " bullets, "1. " numbered items, blank line between paragraphs. No tables.' }
    },
    required: ['title', 'content']
  }
});

async function askGemini(contents, system, withTools, extra, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs || 45000);
  const body = { systemInstruction: { parts: [{ text: system }] }, contents };
  if (withTools) body.tools = TOOLS;
  if (extra) Object.assign(body, extra);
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
      const repeat = a.repeat === 'daily' || a.repeat === 'weekly' ? a.repeat : 'none';
      reminders.push({ id: uid(), title, at, done: false, notified: false, repeat });
      saveRem();
      renderReminders();
      let msg = '⏰ ' + t('act_rem') + ': ' + title + ' — ' + fmtDate(at) + (repeat !== 'none' ? ' ' + t(repeat === 'daily' ? 'rp_label_daily' : 'rp_label_weekly') : '');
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
    if (c.name === 'add_expense') {
      const amount = Number(a.amount);
      if (!(amount > 0) || amount > 1e9) return '⚠️ ' + t('act_bad');
      expenses.push({ id: uid(), amount, note: String(a.note || '').trim().slice(0, 80), date: todayStr(), ts: Date.now() });
      saveExp();
      renderPlanner();
      return '💰 ' + t('act_exp') + ': ' + fmtMoney(amount) + (a.note ? ' — ' + String(a.note).trim().slice(0, 80) : '');
    }
    if (c.name === 'get_weather') {
      return fetchWeather(String(a.city || '').trim().slice(0, 60)).catch((e) => '⚠️ ' + ((e && e.message) || t('w_fail')));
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
    $('#fileName').textContent = '';
    return;
  }
  const isImg = !pendingImage.kind || pendingImage.kind === 'image';
  if (isImg) {
    $('#imgThumb').src = pendingImage.url;
    $('#imgThumb').classList.remove('hidden');
    $('#fileName').textContent = '';
  } else {
    $('#imgThumb').removeAttribute('src');
    $('#imgThumb').classList.add('hidden');
    $('#fileName').textContent = attachLabel(pendingImage);
  }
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
      resolve({ kind: 'image', mime: 'image/jpeg', data: dataUrl.split(',')[1], url: dataUrl });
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
  if (!text && !img) { toast(t('empty_q')); if (hf.on) hfResume(); return; }
  if (busy) { if (hf.on) hfResume(); return; }
  if (!settings.apiKey.trim()) {
    $('#chatInput').value = text;
    toast(t('no_key'), 3500);
    if (hf.on) stopHandsFree();
    showTab('settings');
    return;
  }
  busy = true;
  $('#sendBtn').disabled = true;
  stopSpeak();
  const attach = img ? attachLabel(img) : '';
  const defText = defaultPromptFor(img);
  chat.push({ role: 'user', text: text || defText, hasImage: !!img, attach, ts: Date.now() });
  saveChat();
  renderChat();
  $('#chatInput').value = '';
  autoGrow();
  pendingImage = null;
  renderPreview();
  setState('thinking');
  showTyping();
  try {
    const heavy = img && ['pdf', 'audio', 'video', 'frames'].indexOf(img.kind) >= 0;
    const r = await askGemini(buildContents(img), buildSystem(), true, null, heavy ? 150000 : 45000);
    const notes = [];
    let genReq = '';
    let docReq = null;
    for (const c of r.calls) {
      if (c.name === 'generate_image') genReq = String((c.args && c.args.prompt) || '').trim().slice(0, 900);
      else if (c.name === 'create_pdf') {
        const dt = String((c.args && c.args.title) || '').trim().slice(0, 100);
        const dc = String((c.args && c.args.content) || '').trim().slice(0, 20000);
        if (dc) docReq = { title: dt || t('pdf_default_title'), content: dc };
        else notes.push('⚠️ ' + t('act_bad'));
      } else notes.push(await runAction(c));
    }
    let out = [r.text].concat(notes).filter(Boolean).join('\n\n');
    if (!out && genReq) out = '🎨 ' + t('img_ok');
    if (!out && docReq) out = '📄 ' + t('pdf_made') + ': ' + docReq.title;
    if (!out) throw new Error(t('err_empty'));
    const msg = { role: 'model', text: out, ts: Date.now() };
    if (genReq) msg.gen = { prompt: genReq, state: 'loading' };
    if (docReq) msg.doc = docReq;
    chat.push(msg);
    saveChat();
    hideTyping();
    renderChat();
    setState('idle');
    if (hf.on) speak(out, hfResume);
    else if (settings.autoSpeak) speak(out);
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
    if (hf.on) hfResume();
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
  if (hf.on) { stopHandsFree(); return; }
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

/* ---------- Hands-free mode (v1.3) ---------- */
const hf = { on: false, rec: null, awaiting: false, awaitTimer: null, busy: false, lock: null, fail: 0, netErr: 0 };
const WAKE_SKIP = /[\s\u200c\u200d.,!?।'"\-]/;

function normWake(x) { return String(x || '').split('').filter((ch) => !WAKE_SKIP.test(ch)).join('').toLowerCase(); }
function wakeList() {
  const w = [normWake(settings.wakeWord || 'মাথা মোটা'), normWake('মাথা মোটা'), 'mathamota'].filter(Boolean);
  return Array.from(new Set(w));
}
function findWake(text, wakes) {
  let nrm = '';
  const map = [];
  for (let i = 0; i < text.length; i++) {
    if (WAKE_SKIP.test(text[i])) continue;
    const low = text[i].toLowerCase();
    for (let k = 0; k < low.length; k++) map.push(i);
    nrm += low;
  }
  for (const w of wakes) {
    const idx = nrm.indexOf(w);
    if (idx >= 0) {
      const endN = idx + w.length;
      const origEnd = endN < map.length ? map[endN] : text.length;
      return { found: true, rest: text.slice(origEnd).trim() };
    }
  }
  return { found: false, rest: '' };
}
function cleanRest(r) {
  return String(r || '').replace(/^[\s,।.!?]+/, '').replace(/^(এআই|এ\s?আই|ai)(?=[\s,।.!?]|$)[\s,।.!?]*/i, '').trim();
}
async function getWakeLock() {
  try { if ('wakeLock' in navigator) return await navigator.wakeLock.request('screen'); } catch (e) { /* ignore */ }
  return null;
}
function dropWakeLock(l) { try { if (l) l.release(); } catch (e) { /* ignore */ } }

function updateHfUi() {
  const b = $('#hfBtn');
  if (!b) return;
  b.classList.toggle('on', hf.on);
  b.textContent = hf.on ? t('hf_on_label') : t('hf_off_label');
}
async function startHandsFree() {
  if (hf.on) return;
  if (!SR) { toast(t('no_sr'), 4000); return; }
  if (!settings.apiKey.trim()) { toast(t('no_key'), 3500); showTab('settings'); return; }
  stopSpeak();
  if (listening && rec) { try { rec.stop(); } catch (e) { /* ignore */ } }
  hf.on = true; hf.busy = false; hf.awaiting = false; hf.fail = 0; hf.netErr = 0;
  updateHfUi();
  hf.lock = await getWakeLock();
  toast(hf.lock ? t('hf_on') : t('hf_nowake'), 4000);
  hfListen();
}
function stopHandsFree() {
  const was = hf.on;
  hf.on = false; hf.awaiting = false; hf.busy = false;
  clearTimeout(hf.awaitTimer);
  try { if (hf.rec) hf.rec.abort(); } catch (e) { /* ignore */ }
  hf.rec = null;
  dropWakeLock(hf.lock);
  hf.lock = null;
  updateHfUi();
  if (state === 'listening') setState('idle');
  if (was) toast(t('hf_stopped'));
}
function hfListen() {
  if (!hf.on || hf.busy || hf.rec) return;
  if (document.hidden) return;
  let got = '';
  try {
    const r = new SR();
    hf.rec = r;
    r.lang = settings.recLang;
    r.interimResults = false;
    r.continuous = false;
    r.onstart = () => { if (hf.on && !hf.busy) setState('listening'); };
    r.onresult = (ev) => {
      hf.fail = 0; hf.netErr = 0;
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) got += ev.results[i][0].transcript + ' ';
      }
    };
    r.onerror = (ev) => {
      const e = ev.error;
      if (e === 'not-allowed' || e === 'service-not-allowed') { toast(t('sr_denied'), 4000); stopHandsFree(); }
      else if (e === 'network') { hf.netErr++; if (hf.netErr >= 3) { toast(t('sr_network'), 4000); stopHandsFree(); } }
    };
    r.onend = () => {
      if (hf.rec === r) hf.rec = null;
      if (!hf.on) return;
      got = got.trim();
      if (got) hfHandle(got);
      else if (!hf.busy) setTimeout(hfListen, 400);
    };
    r.start();
  } catch (e) {
    hf.rec = null;
    hf.fail++;
    if (hf.fail > 5) { toast(t('sr_err')); stopHandsFree(); } else setTimeout(hfListen, 1000);
  }
}
function hfHandle(text) {
  const f = findWake(text, wakeList());
  if (hf.awaiting) {
    hf.awaiting = false;
    clearTimeout(hf.awaitTimer);
    const cmd = cleanRest(f.found ? f.rest : text);
    if (cmd) { hfSend(cmd); return; }
  } else if (f.found) {
    const cmd = cleanRest(f.rest);
    if (cmd.length > 1) { hfSend(cmd); return; }
    hf.awaiting = true;
    clearTimeout(hf.awaitTimer);
    hf.awaitTimer = setTimeout(() => { hf.awaiting = false; }, 15000);
    hf.busy = true;
    speak(t('hf_yes'), hfResume);
    return;
  }
  setTimeout(hfListen, 200);
}
function hfSend(cmd) { hf.busy = true; send(cmd); }
function hfResume() { hf.busy = false; if (hf.on) setTimeout(hfListen, 350); }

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
let speakToken = 0;
function speak(text, onEnd) {
  const done = () => { if (onEnd) onEnd(); };
  if (!('speechSynthesis' in window)) { toast(t('no_tts')); done(); return; }
  stopSpeak();
  const clean = String(text).replace(/```[\s\S]*?```/g, ' ').replace(/https?:\/\/\S+/g, ' ').replace(/[*`#_>]/g, '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').trim();
  if (!clean) { done(); return; }
  const my = ++speakToken;
  const u = new SpeechSynthesisUtterance(clean);
  const bn = hasBn(clean);
  let v = null;
  if (settings.voiceURI) v = voices.find((x) => x.voiceURI === settings.voiceURI) || null;
  if (!v) v = voices.find((x) => (bn ? /^bn/i : /^en/i).test(x.lang)) || null;
  if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = bn ? 'bn-BD' : 'en-US'; }
  if (bn && !voices.some((x) => /^bn/i.test(x.lang)) && !warnedBn) { warnedBn = true; toast(t('no_bn_voice'), 6000); }
  u.rate = Number(settings.rate) || 1;
  u.onstart = () => setState('speaking');
  const finish = () => { if (state === 'speaking') setState('idle'); if (my === speakToken) done(); };
  u.onend = finish;
  u.onerror = finish;
  speechSynthesis.speak(u);
}
function stopSpeak() {
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  if (state === 'speaking') setState('idle');
}

/* ---------- Slideshow video (v1.3) ---------- */
const MAX_SLIDES = 12;
let videoSlides = []; // { id, src, im, caption }
let videoAudio = null; // { name, url, duration }
const vd = { busy: false, cancel: false, story: false, resultUrl: '', resultName: '' };

function vdSize() {
  const v = $('#vdSize').value;
  if (v === 'l') return [1280, 720];
  if (v === 's') return [720, 720];
  return [720, 1280];
}
function slideAt(durs, tm) {
  let acc = 0;
  for (let i = 0; i < durs.length; i++) {
    if (tm < acc + durs[i] || i === durs.length - 1) {
      return { i, lt: Math.min(durs[i], Math.max(0, tm - acc)), dur: durs[i] };
    }
    acc += durs[i];
  }
  return { i: 0, lt: 0, dur: durs[0] || 1 };
}
function wrapLines(measure, text, maxW) {
  const out = [];
  String(text).split('\n').forEach((para) => {
    const words = para.split(/\s+/).filter(Boolean);
    let line = '';
    words.forEach((w) => {
      const test = line ? line + ' ' + w : w;
      if (!line || measure(test) <= maxW) line = test;
      else { out.push(line); line = w; }
    });
    if (line) out.push(line);
  });
  return out;
}
function pickMime() {
  const c = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  for (const m of c) {
    try { if (MediaRecorder.isTypeSupported(m)) return m; } catch (e) { /* ignore */ }
  }
  return '';
}
function drawCaption(g, text, W, H, alpha) {
  const fs = Math.round(Math.min(W, H) * 0.055);
  g.font = '700 ' + fs + 'px "Noto Sans Bengali", "Hind Siliguri", system-ui, sans-serif';
  const lines = wrapLines((x) => g.measureText(x).width, text, W * 0.86).slice(0, 6);
  if (!lines.length) return;
  const lh = Math.round(fs * 1.4);
  const boxH = lines.length * lh + fs;
  const y0 = H - boxH - Math.round(H * 0.06);
  g.globalAlpha = alpha * 0.55;
  g.fillStyle = '#000';
  g.fillRect(W * 0.04, y0, W * 0.92, boxH);
  g.globalAlpha = alpha;
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  lines.forEach((ln, k) => g.fillText(ln, W / 2, y0 + fs / 2 + lh * k + lh / 2));
  g.globalAlpha = 1;
}
function drawSlide(g, s, W, H, p, alpha, zoom) {
  const iw = s.im.naturalWidth || s.im.width;
  const ih = s.im.naturalHeight || s.im.height;
  const base = Math.max(W / iw, H / ih);
  const sc = base * (1 + (zoom ? 0.08 * p : 0));
  const dw = iw * sc;
  const dh = ih * sc;
  g.globalAlpha = alpha;
  g.drawImage(s.im, (W - dw) / 2, (H - dh) / 2, dw, dh);
  g.globalAlpha = 1;
  if (s.caption && s.caption.trim()) drawCaption(g, s.caption.trim(), W, H, alpha);
}
function drawVideoFrame(g, slides, durs, tm, W, H, zoom) {
  g.fillStyle = '#000';
  g.fillRect(0, 0, W, H);
  const cur = slideAt(durs, tm);
  const fade = Math.min(0.6, cur.dur / 3);
  drawSlide(g, slides[cur.i], W, H, cur.lt / cur.dur, 1, zoom);
  if (cur.i < slides.length - 1 && cur.lt > cur.dur - fade) {
    const a = (cur.lt - (cur.dur - fade)) / fade;
    drawSlide(g, slides[cur.i + 1], W, H, 0, Math.min(1, a), zoom);
  }
}

function updateVdUi() {
  const b = $('#vdMake');
  if (b) b.textContent = vd.busy ? t('vd_stop') : t('vd_make');
}
function renderVideoAudio() {
  const box = $('#vdAudioInfo');
  box.innerHTML = '';
  if (!videoAudio) return;
  box.appendChild(document.createTextNode('🎵 ' + videoAudio.name + (videoAudio.duration ? ' (' + n(Math.round(videoAudio.duration)) + ' ' + t('vd_sec') + ') ' : ' ')));
  const rm = el('button', 'icon-btn small', '✕');
  rm.type = 'button';
  rm.setAttribute('aria-label', t('vd_audio_remove'));
  rm.onclick = () => { try { URL.revokeObjectURL(videoAudio.url); } catch (e) { /* ignore */ } videoAudio = null; renderVideoAudio(); };
  box.appendChild(rm);
}
function renderVideoList() {
  const ul = $('#vdList');
  ul.innerHTML = '';
  if (!videoSlides.length) ul.appendChild(el('li', 'empty', t('vd_empty')));
  videoSlides.forEach((s, idx) => {
    const li = el('li', 'item vd-item');
    const th = document.createElement('img');
    th.className = 'vd-thumb';
    th.alt = '';
    th.src = s.src;
    const body = el('div', 'grow');
    body.appendChild(el('div', 'sub', '#' + n(idx + 1)));
    const ta = document.createElement('textarea');
    ta.rows = 2;
    ta.maxLength = 200;
    ta.value = s.caption;
    ta.placeholder = t('vd_cap_ph');
    ta.oninput = () => { s.caption = ta.value; };
    body.appendChild(ta);
    const col = el('div', 'vd-btns');
    const up = el('button', 'icon-btn small', '↑'); up.type = 'button';
    up.onclick = () => { if (idx > 0) { const x = videoSlides[idx - 1]; videoSlides[idx - 1] = s; videoSlides[idx] = x; renderVideoList(); } };
    const dn = el('button', 'icon-btn small', '↓'); dn.type = 'button';
    dn.onclick = () => { if (idx < videoSlides.length - 1) { const x = videoSlides[idx + 1]; videoSlides[idx + 1] = s; videoSlides[idx] = x; renderVideoList(); } };
    const del = el('button', 'icon-btn small', '🗑'); del.type = 'button';
    del.setAttribute('aria-label', t('del'));
    del.onclick = () => { videoSlides = videoSlides.filter((y) => y.id !== s.id); renderVideoList(); };
    col.append(up, dn, del);
    li.append(th, body, col);
    ul.appendChild(li);
  });
  renderVideoAudio();
  updateVdUi();
}
async function addSlide(src, caption) {
  const im = new Image();
  await new Promise((res, rej) => {
    im.onload = res;
    im.onerror = () => rej(new Error(t('img_err')));
    im.src = src;
  });
  videoSlides.push({ id: uid(), src, im, caption: caption || '' });
}
async function onPickSlidePhotos(ev) {
  const files = Array.from(ev.target.files || []);
  ev.target.value = '';
  for (const f of files) {
    if (videoSlides.length >= MAX_SLIDES) { toast(t('vd_max')); break; }
    if (!/^image\//.test(f.type)) continue;
    try { const im = await loadImage(f); await addSlide(im.url, ''); } catch (e) { toast(t('img_err')); }
  }
  renderVideoList();
}
async function onPickAudio(ev) {
  const f = ev.target.files && ev.target.files[0];
  ev.target.value = '';
  if (!f) return;
  try {
    const url = URL.createObjectURL(f);
    const dur = await new Promise((res, rej) => {
      const a = new Audio();
      a.preload = 'metadata';
      a.onloadedmetadata = () => res(a.duration);
      a.onerror = () => rej(new Error('audio'));
      a.src = url;
    });
    if (videoAudio) { try { URL.revokeObjectURL(videoAudio.url); } catch (e) { /* ignore */ } }
    videoAudio = { name: f.name, url, duration: isFinite(dur) ? dur : 0 };
    renderVideoAudio();
  } catch (e) { toast(t('vd_noaudio')); }
}
async function urlToBlobUrl(url) {
  try {
    const r = await fetch(url, { mode: 'cors' });
    if (!r.ok) throw new Error('http');
    return URL.createObjectURL(await r.blob());
  } catch (e) { throw new Error(t('vd_cors')); }
}
async function vdGenerate() {
  if (vd.busy) return;
  const raw = $('#vdPrompt').value.trim();
  if (!raw) { toast(t('empty_q')); return; }
  if (videoSlides.length >= MAX_SLIDES) { toast(t('vd_max')); return; }
  const btn = $('#vdGen');
  btn.disabled = true;
  $('#vdStat').textContent = t('vd_gen_wait');
  try {
    let p = raw;
    if (hasBn(raw) && settings.apiKey.trim()) {
      try {
        const r = await askGemini([{ role: 'user', parts: [{ text: 'Rewrite this as a detailed English prompt for an image generator. Output only the prompt.\n\n' + raw }] }], 'You write concise English image prompts.');
        if (r.text) p = r.text;
      } catch (e) { /* use the original text */ }
    }
    let src;
    if (settings.imgProvider === 'gemini') src = await genGeminiImage(p);
    else src = await urlToBlobUrl(await genPollinations(p));
    await addSlide(src, '');
    $('#vdPrompt').value = '';
    renderVideoList();
  } catch (e) {
    toast(e.message || t('img_fail'), 6000);
  }
  $('#vdStat').textContent = '';
  btn.disabled = false;
}
async function makeVideo() {
  if (vd.busy) { vd.cancel = true; return; }
  if (!videoSlides.length) { toast(t('vd_none')); return; }
  if (typeof MediaRecorder === 'undefined' || !HTMLCanvasElement.prototype.captureStream) { toast(t('vd_unsupported'), 5000); return; }
  vd.busy = true;
  vd.cancel = false;
  updateVdUi();
  const [W, H] = vdSize();
  const zoom = $('#vdZoom').checked;
  let per = Number($('#vdDur').value) || 4;
  if ($('#vdSync').checked && videoAudio && videoAudio.duration > 0) per = Math.max(1.5, videoAudio.duration / videoSlides.length);
  const durs = videoSlides.map(() => per);
  const total = per * videoSlides.length;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d');
  let lock = null, audioEl = null, actx = null;
  try {
    lock = await getWakeLock();
    drawVideoFrame(g, videoSlides, durs, 0, W, H, zoom);
    const stream = canvas.captureStream(30);
    if (videoAudio) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) throw new Error('no audio context');
        audioEl = new Audio(videoAudio.url);
        actx = new AC();
        await actx.resume();
        const srcNode = actx.createMediaElementSource(audioEl);
        const dest = actx.createMediaStreamDestination();
        srcNode.connect(dest);
        dest.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr));
      } catch (e) { audioEl = null; toast(t('vd_noaudio')); }
    }
    const mime = pickMime();
    const mr = mime ? new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 3500000 }) : new MediaRecorder(stream);
    const chunks = [];
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    const stopped = new Promise((res) => { mr.onstop = res; });
    mr.start(1000);
    if (audioEl) { try { await audioEl.play(); } catch (e) { toast(t('vd_noaudio')); } }
    const t0 = performance.now();
    await new Promise((resolve) => {
      const frame = () => {
        const el2 = (performance.now() - t0) / 1000;
        if (vd.cancel || el2 >= total) { resolve(); return; }
        drawVideoFrame(g, videoSlides, durs, el2, W, H, zoom);
        $('#vdBar').style.width = Math.round((el2 / total) * 100) + '%';
        $('#vdStat').textContent = t('vd_rendering') + ' — ' + n(Math.floor(el2)) + '/' + n(Math.ceil(total)) + ' ' + t('vd_sec');
        requestAnimationFrame(frame);
      };
      frame();
    });
    if (!vd.cancel) drawVideoFrame(g, videoSlides, durs, total, W, H, zoom);
    await new Promise((r) => setTimeout(r, 250));
    if (audioEl) { try { audioEl.pause(); } catch (e) { /* ignore */ } }
    mr.stop();
    await stopped;
    if (vd.cancel) {
      toast(t('vd_cancelled'));
    } else {
      const blob = new Blob(chunks, { type: mr.mimeType || mime || 'video/webm' });
      if (!blob.size) throw new Error(t('vd_fail'));
      if (vd.resultUrl) { try { URL.revokeObjectURL(vd.resultUrl); } catch (e) { /* ignore */ } }
      vd.resultUrl = URL.createObjectURL(blob);
      vd.resultName = 'matha-mota-video-' + Date.now() + (String(blob.type).indexOf('mp4') >= 0 ? '.mp4' : '.webm');
      $('#vdVideo').src = vd.resultUrl;
      $('#vdResult').classList.remove('hidden');
      toast(t('vd_done'), 4000);
    }
  } catch (e) {
    toast((e && e.message) || t('vd_fail'), 6000);
  } finally {
    vd.busy = false;
    vd.cancel = false;
    dropWakeLock(lock);
    try { if (actx) actx.close(); } catch (e) { /* ignore */ }
    $('#vdStat').textContent = '';
    updateVdUi();
  }
}
function saveVideo() {
  if (!vd.resultUrl) return;
  const a = document.createElement('a');
  a.href = vd.resultUrl;
  a.download = vd.resultName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  toast(t('vd_saved'), 5000);
}

/* ---------- Expenses, weather, daily card (v1.4) ---------- */
function fmtMoney(x) { return '৳' + n(Number(x).toLocaleString('en-US', { maximumFractionDigits: 2 })); }
function renderExpenses() {
  const d = $('#plDate').value || todayStr();
  const list = expenses.filter((x) => x.date === d);
  const ul = $('#exList');
  ul.innerHTML = '';
  if (!list.length) ul.appendChild(el('li', 'empty', t('ex_empty')));
  list.forEach((x) => {
    const li = el('li', 'item');
    const body = el('div', 'grow');
    body.appendChild(el('div', 'title', fmtMoney(x.amount) + (x.note ? ' — ' + x.note : '')));
    const del = el('button', 'icon-btn small', '🗑');
    del.type = 'button';
    del.setAttribute('aria-label', t('del'));
    del.onclick = () => { expenses = expenses.filter((y) => y.id !== x.id); saveExp(); renderExpenses(); };
    li.append(body, del);
    ul.appendChild(li);
  });
  const dayTotal = list.reduce((a, x) => a + x.amount, 0);
  const month = d.slice(0, 7);
  const monthTotal = expenses.filter((x) => String(x.date).indexOf(month) === 0).reduce((a, x) => a + x.amount, 0);
  $('#exStat').textContent = t('ex_day') + ': ' + fmtMoney(dayTotal) + ' • ' + t('ex_month') + ': ' + fmtMoney(monthTotal);
}

const WMAP = {
  0: ['পরিষ্কার আকাশ', 'Clear sky'], 1: ['প্রায় পরিষ্কার', 'Mostly clear'], 2: ['আংশিক মেঘলা', 'Partly cloudy'], 3: ['মেঘলা', 'Overcast'],
  45: ['কুয়াশা', 'Fog'], 48: ['কুয়াশা', 'Fog'], 51: ['হালকা গুঁড়ি বৃষ্টি', 'Light drizzle'], 53: ['গুঁড়ি বৃষ্টি', 'Drizzle'], 55: ['ঘন গুঁড়ি বৃষ্টি', 'Heavy drizzle'],
  61: ['হালকা বৃষ্টি', 'Light rain'], 63: ['বৃষ্টি', 'Rain'], 65: ['ভারী বৃষ্টি', 'Heavy rain'], 71: ['হালকা তুষারপাত', 'Light snow'], 73: ['তুষারপাত', 'Snow'], 75: ['ভারী তুষারপাত', 'Heavy snow'],
  80: ['বৃষ্টির ঝাপটা', 'Rain showers'], 81: ['বৃষ্টির ঝাপটা', 'Rain showers'], 82: ['ভারী বৃষ্টির ঝাপটা', 'Heavy showers'],
  95: ['বজ্রসহ বৃষ্টি', 'Thunderstorm'], 96: ['বজ্রসহ শিলাবৃষ্টি', 'Thunderstorm with hail'], 99: ['বজ্রসহ শিলাবৃষ্টি', 'Thunderstorm with hail']
};
function wdesc(code) { const e = WMAP[code]; return e ? e[settings.lang === 'bn' ? 0 : 1] : ''; }
async function fetchWeather(city) {
  let lat, lon, name = '';
  try {
    if (city) {
      const gr = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(city) + '&count=1&language=en&format=json');
      const gd = await gr.json();
      const p = gd && gd.results && gd.results[0];
      if (!p) throw new Error(t('w_nocity'));
      lat = p.latitude; lon = p.longitude; name = p.name || city;
    } else {
      if (!navigator.geolocation) throw new Error(t('w_fail'));
      const pos = await new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej, { timeout: 15000, maximumAge: 600000 }));
      lat = pos.coords.latitude; lon = pos.coords.longitude;
    }
  } catch (e) {
    if (e && e.code === 1) throw new Error(t('w_denied'));
    throw new Error((e && e.message) || t('w_fail'));
  }
  let data;
  try {
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
      '&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1');
    if (!r.ok) throw new Error('http');
    data = await r.json();
  } catch (e) { throw new Error(t('w_fail')); }
  const cur = data && data.current;
  const day = data && data.daily;
  if (!cur) throw new Error(t('w_fail'));
  let s = '🌤 ' + (name || t('w_here')) + ': ' + n(Math.round(cur.temperature_2m)) + '°C, ' + wdesc(cur.weather_code);
  if (day && day.temperature_2m_max) {
    s += ' — ' + t('w_today') + ' ' + n(Math.round(day.temperature_2m_min[0])) + '°–' + n(Math.round(day.temperature_2m_max[0])) + '°C';
    if (day.precipitation_probability_max && day.precipitation_probability_max[0] != null) s += ', ' + t('w_rain') + ' ' + n(day.precipitation_probability_max[0]) + '%';
  }
  return s;
}
let weatherLine = '';
function dailyCard() {
  const box = el('div', 'msg ai daily');
  const today = todayStr();
  const tl = tasks.filter((x) => x.date === today);
  const done = tl.filter((x) => x.done).length;
  const exp = expenses.filter((x) => x.date === today).reduce((a, x) => a + x.amount, 0);
  const endDay = new Date(); endDay.setHours(23, 59, 59, 999);
  const now = Date.now();
  const rem = reminders.filter((r) => !r.done && r.at >= now && r.at <= endDay.getTime()).sort((a, b) => a.at - b.at);
  box.appendChild(el('div', 'title', t('dc_title')));
  box.appendChild(el('div', null, '✅ ' + t('dc_tasks') + ': ' + n(done) + '/' + n(tl.length)));
  let remText = '⏰ ' + t('dc_none_rem');
  if (rem.length) {
    remText = '⏰ ' + t('dc_rem') + ': ' + rem.slice(0, 3).map((r) => {
      let tm = '';
      try { tm = new Date(r.at).toLocaleTimeString(locale(), { hour: 'numeric', minute: '2-digit' }); } catch (e) { tm = ''; }
      return tm + ' ' + r.title;
    }).join(' • ');
  }
  box.appendChild(el('div', null, remText));
  box.appendChild(el('div', null, '💰 ' + t('dc_exp') + ': ' + fmtMoney(exp)));
  const w = el('div', 'dc-weather', weatherLine);
  box.appendChild(w);
  const b = el('button', 'btn small', t('dc_weather'));
  b.type = 'button';
  b.onclick = async () => {
    b.disabled = true;
    try { weatherLine = await fetchWeather(''); w.textContent = weatherLine; } catch (e) { w.textContent = '⚠️ ' + ((e && e.message) || t('w_fail')); }
    b.disabled = false;
  };
  box.appendChild(b);
  return box;
}

/* ---------- Repeating reminders + snooze (v1.4) ---------- */
function nextOccurrence(at, repeat, now) {
  if (repeat !== 'daily' && repeat !== 'weekly') return 0;
  const d = new Date(at);
  const days = repeat === 'daily' ? 1 : 7;
  let guard = 0;
  while (d.getTime() <= now && guard++ < 5000) d.setDate(d.getDate() + days);
  return d.getTime();
}
function snoozeReminder(r) {
  reminders.push({ id: uid(), title: r.title, at: Date.now() + 10 * 60000, done: false, notified: false, repeat: 'none' });
  saveRem();
  renderReminders();
  toast(t('rm_snoozed'));
}

/* ---------- Files: PDF / text (v1.4) ---------- */
function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result);
    fr.onerror = () => reject(fr.error || new Error('read'));
    fr.readAsDataURL(file);
  });
}
/* ---------- Media analysis: audio / video / PDF / text (v1.5) ---------- */
const INLINE_MAX = 14 * 1024 * 1024; // base64 inflates ~33%, the API request limit is 20 MB
const EXT_MIME = { mp3: 'audio/mp3', m4a: 'audio/m4a', aac: 'audio/aac', wav: 'audio/wav', ogg: 'audio/ogg', oga: 'audio/ogg', opus: 'audio/opus', flac: 'audio/flac',
  mp4: 'video/mp4', m4v: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', mpeg: 'video/mpeg', mpg: 'video/mpg', '3gp': 'video/3gpp', wmv: 'video/wmv', avi: 'video/avi', flv: 'video/x-flv',
  pdf: 'application/pdf', txt: 'text/plain', md: 'text/plain', csv: 'text/plain', json: 'text/plain', log: 'text/plain' };
const AUDIO_OK = ['audio/mp3', 'audio/mpeg', 'audio/mpga', 'audio/m4a', 'audio/mp4', 'audio/aac', 'audio/wav', 'audio/ogg', 'audio/opus', 'audio/flac', 'audio/webm', 'audio/pcm'];
const VIDEO_OK = ['video/mp4', 'video/mpeg', 'video/mpg', 'video/quicktime', 'video/webm', 'video/wmv', 'video/3gpp', 'video/x-flv', 'video/avi'];

function mimeOf(file) {
  let m = String((file && file.type) || '').toLowerCase();
  const ext = String((file && file.name) || '').split('.').pop().toLowerCase();
  if (m === 'audio/x-m4a') m = 'audio/m4a';
  if (m === 'audio/x-wav' || m === 'audio/wave') m = 'audio/wav';
  if (m === 'video/x-m4v') m = 'video/mp4';
  if (!m || m === 'application/octet-stream') m = EXT_MIME[ext] || '';
  return m;
}
function attachLabel(img) {
  if (!img) return '';
  const nm = img.name ? ' ' + img.name : '';
  if (!img.kind || img.kind === 'image') return '📷';
  if (img.kind === 'audio') return '🎵' + nm;
  if (img.kind === 'video') return '🎬' + nm;
  if (img.kind === 'frames') return '🎞️' + nm + ' (' + n((img.frames || []).length) + ')';
  return '📄' + nm;
}
function defaultPromptFor(img) {
  if (!img || !img.kind || img.kind === 'image') return t('img_default');
  if (img.kind === 'audio') return t('aud_default');
  if (img.kind === 'video' || img.kind === 'frames') return t('vid_default');
  return t('file_default');
}
function fmtClock(sec) { const s = Math.max(0, Math.round(sec)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

async function sampleVideoFrames(file, count) {
  const url = URL.createObjectURL(file);
  const v = document.createElement('video');
  v.muted = true;
  v.playsInline = true;
  v.preload = 'auto';
  try {
    await new Promise((res, rej) => {
      const to = setTimeout(() => rej(new Error(t('vd_decode'))), 20000);
      v.onloadedmetadata = () => { clearTimeout(to); res(); };
      v.onerror = () => { clearTimeout(to); rej(new Error(t('vd_decode'))); };
      v.src = url;
    });
    const dur = isFinite(v.duration) && v.duration > 0 ? v.duration : 0;
    if (!dur || !v.videoWidth) throw new Error(t('vd_decode'));
    const sc = Math.min(1, 768 / Math.max(v.videoWidth, v.videoHeight));
    const cw = Math.max(1, Math.round(v.videoWidth * sc));
    const ch = Math.max(1, Math.round(v.videoHeight * sc));
    const cv = document.createElement('canvas');
    cv.width = cw;
    cv.height = ch;
    const g = cv.getContext('2d');
    const frames = [];
    for (let i = 0; i < count; i++) {
      const tm = Math.max(0, Math.min(dur - 0.05, (dur * (i + 0.5)) / count));
      await new Promise((res, rej) => {
        const to = setTimeout(() => rej(new Error(t('vd_decode'))), 15000);
        v.onseeked = () => { clearTimeout(to); res(); };
        v.currentTime = tm;
      });
      g.drawImage(v, 0, 0, cw, ch);
      frames.push({ mime: 'image/jpeg', data: cv.toDataURL('image/jpeg', 0.8).split(',')[1], t: tm });
    }
    return { frames, duration: dur };
  } finally {
    try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
  }
}

async function onPickFile(ev) {
  const file = ev.target.files && ev.target.files[0];
  ev.target.value = '';
  if (!file) return;
  const mime = mimeOf(file);
  const ext = String(file.name || '').split('.').pop().toLowerCase();
  try {
    if (mime === 'application/pdf') {
      if (file.size > INLINE_MAX) { toast(t('file_big'), 5000); return; }
      toast(t('file_reading'));
      const du = await readAsDataURL(file);
      pendingImage = { kind: 'pdf', mime, data: String(du).split(',')[1], name: file.name };
    } else if (mime.indexOf('audio/') === 0) {
      if (AUDIO_OK.indexOf(mime) < 0) { toast(t('aud_unsupported'), 6000); return; }
      if (file.size > INLINE_MAX) { toast(t('aud_big'), 6000); return; }
      toast(t('file_reading'));
      const du = await readAsDataURL(file);
      pendingImage = { kind: 'audio', mime, data: String(du).split(',')[1], name: file.name };
    } else if (mime.indexOf('video/') === 0) {
      if (VIDEO_OK.indexOf(mime) >= 0 && file.size <= INLINE_MAX) {
        toast(t('file_reading'));
        const du = await readAsDataURL(file);
        pendingImage = { kind: 'video', mime, data: String(du).split(',')[1], name: file.name };
      } else {
        toast(t('vd_sampling'), 6000);
        const r = await sampleVideoFrames(file, 12);
        pendingImage = { kind: 'frames', name: file.name, frames: r.frames, duration: r.duration };
      }
    } else if (mime.indexOf('text/') === 0 || ['txt', 'md', 'csv', 'json', 'log'].indexOf(ext) >= 0) {
      const txt = (await file.text()).slice(0, 40000);
      if (!txt.trim()) { toast(t('file_err')); return; }
      pendingImage = { kind: 'text', name: file.name, text: txt };
    } else {
      toast(t('file_unsupported'), 5000);
      return;
    }
    renderPreview();
  } catch (e) { toast((e && e.message) || t('file_err'), 5000); }
}

/* ---------- Story to slideshow (v1.4) ---------- */
function parseScenes(txt) {
  const s = String(txt || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  let data;
  try { data = JSON.parse(s); } catch (e) {
    const m = s.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    try { data = JSON.parse(m ? m[0] : ''); } catch (e2) { throw new Error(t('vd_story_fail')); }
  }
  const arr = Array.isArray(data) ? data : (data && Array.isArray(data.scenes) ? data.scenes : []);
  const out = arr.map((x) => ({
    caption: String((x && x.caption) || '').trim().slice(0, 140),
    image_prompt: String((x && (x.image_prompt || x.imagePrompt)) || '').trim().slice(0, 500)
  })).filter((x) => x.image_prompt).slice(0, 8);
  if (!out.length) throw new Error(t('vd_story_fail'));
  return out;
}
async function generateSlideImage(p) {
  if (settings.imgProvider === 'gemini') return genGeminiImage(p);
  return urlToBlobUrl(await genPollinations(p));
}
async function vdStory() {
  if (vd.busy || vd.story) return;
  const topic = $('#vdStory').value.trim();
  if (!topic) { toast(t('empty_q')); return; }
  if (!settings.apiKey.trim()) { toast(t('no_key'), 3500); showTab('settings'); return; }
  const btn = $('#vdStoryBtn');
  const stat = $('#vdStat');
  vd.story = true;
  btn.disabled = true;
  try {
    stat.textContent = t('vd_story_wait');
    const prompt = 'Topic: ' + topic + '\n\nCreate a slideshow video story with exactly 5 scenes. ' +
      'For each scene write a short caption in Bengali (maximum 14 words) and an image_prompt in English describing the picture. ' +
      'Use the same visual style in every image_prompt (for example: warm watercolor illustration). ' +
      'Return only JSON in this shape: {"scenes":[{"caption":"...","image_prompt":"..."}]}';
    const r = await askGemini([{ role: 'user', parts: [{ text: prompt }] }], 'You are a creative storyboard writer. Output valid JSON only.', false, { generationConfig: { responseMimeType: 'application/json' } });
    const scenes = parseScenes(r.text);
    let made = 0, failed = 0;
    for (let i = 0; i < scenes.length; i++) {
      if (videoSlides.length >= MAX_SLIDES) { toast(t('vd_max')); break; }
      stat.textContent = t('vd_story_img') + ' ' + n(i + 1) + '/' + n(scenes.length);
      try {
        const src = await generateSlideImage(scenes[i].image_prompt);
        await addSlide(src, scenes[i].caption);
        made++;
        renderVideoList();
      } catch (e) {
        failed++;
        toast((e && e.message) || t('img_fail'), 5000);
        if (failed >= 2 && made === 0) break;
      }
      if (settings.imgProvider !== 'gemini' && i < scenes.length - 1) await new Promise((r2) => setTimeout(r2, 3000));
    }
    if (made) { toast(t('vd_story_done'), 5000); $('#vdStory').value = ''; }
  } catch (e) { toast((e && e.message) || t('vd_story_fail'), 6000); }
  stat.textContent = '';
  btn.disabled = false;
  vd.story = false;
}

/* ---------- PDF creation (v1.5): pages drawn on a canvas, packed into a real PDF file ---------- */
const PDF_FONT = '"Noto Sans Bengali", "Hind Siliguri", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

function layoutDoc(measure, title, content, W, H) {
  const M = 110;
  const usableW = W - 2 * M;
  const bottom = H - M - 30;
  const pages = [[]];
  let y = M;
  const cur = () => pages[pages.length - 1];
  const need = (h) => { if (y + h > bottom && cur().length) { pages.push([]); y = M; } };
  const addText = (text, o) => {
    const font = (o.bold ? '700 ' : '400 ') + o.size + 'px ' + PDF_FONT;
    const lines = wrapLines((x) => measure(x, font), text, usableW - (o.indent || 0));
    const lh = Math.round(o.size * 1.5);
    lines.forEach((ln, i) => {
      need(lh + (i === 0 ? (o.keep || 0) : 0));
      if (i === 0 && o.bullet) cur().push({ t: 'text', text: o.bullet, x: M + (o.bulletX || 0), y, font, color: o.color });
      cur().push({ t: 'text', text: ln, x: o.center ? W / 2 : M + (o.indent || 0), y, font, color: o.color, align: o.center ? 'center' : 'left' });
      y += lh;
    });
    y += o.gap || 0;
  };
  const strip = (s) => String(s).replace(/\*\*|__|`/g, '').trim();
  addText(strip(title || ''), { size: 60, bold: true, color: '#0b3d91', center: true, gap: 8 });
  need(30);
  cur().push({ t: 'rect', x: M, y, w: usableW, h: 4, color: '#0b3d91' });
  y += 20;
  let dateStr = '';
  try { dateStr = new Date().toLocaleDateString(settings.lang === 'bn' ? 'bn-BD' : 'en-GB', { dateStyle: 'long' }); } catch (e) { dateStr = ''; }
  if (dateStr) addText(dateStr, { size: 26, color: '#666666', center: true, gap: 26 });
  String(content || '').replace(/\r/g, '').split('\n').forEach((raw) => {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) { y += 12; return; }
    let m;
    if ((m = line.match(/^\s*#{3,}\s+(.*)$/))) addText(strip(m[1]), { size: 38, bold: true, color: '#1a1a1a', keep: 80, gap: 6 });
    else if ((m = line.match(/^\s*##\s+(.*)$/))) addText(strip(m[1]), { size: 44, bold: true, color: '#0b3d91', keep: 90, gap: 8 });
    else if ((m = line.match(/^\s*#\s+(.*)$/))) addText(strip(m[1]), { size: 52, bold: true, color: '#0b3d91', keep: 100, gap: 10 });
    else if ((m = line.match(/^\s*[-*•]\s+(.*)$/))) addText(strip(m[1]), { size: 34, color: '#111111', indent: 48, bullet: '•', bulletX: 14, gap: 4 });
    else if ((m = line.match(/^\s*([0-9০-৯]+[.)])\s+(.*)$/))) addText(strip(m[2]), { size: 34, color: '#111111', indent: 60, bullet: m[1], bulletX: 0, gap: 4 });
    else addText(strip(line), { size: 34, color: '#111111', gap: 8 });
  });
  pages.forEach((p, i) => {
    p.push({ t: 'text', text: t('pdf_page') + ' ' + n(i + 1) + ' / ' + n(pages.length), x: W / 2, y: H - M + 10, font: '400 24px ' + PDF_FONT, color: '#888888', align: 'center' });
  });
  return pages;
}
function drawPage(g, cmds, W, H) {
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, W, H);
  g.textBaseline = 'top';
  cmds.forEach((c) => {
    if (c.t === 'rect') { g.fillStyle = c.color; g.fillRect(c.x, c.y, c.w, c.h); }
    else { g.font = c.font; g.fillStyle = c.color; g.textAlign = c.align || 'left'; g.fillText(c.text, c.x, c.y); }
  });
}
function pdfFromJpegs(pages) {
  const enc = new TextEncoder();
  const parts = [];
  let len = 0;
  const offs = [];
  const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
  const obj = (id) => { offs[id] = len; push(id + ' 0 obj\n'); };
  const N = pages.length;
  push('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
  obj(1); push('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  obj(2); push('<< /Type /Pages /Kids [' + pages.map((_, i) => (3 + 3 * i) + ' 0 R').join(' ') + '] /Count ' + N + ' >>\nendobj\n');
  pages.forEach((p, i) => {
    const pid = 3 + 3 * i, cid = pid + 1, iid = pid + 2;
    obj(pid);
    push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ' + iid + ' 0 R >> >> /Contents ' + cid + ' 0 R >>\nendobj\n');
    const cs = 'q 595 0 0 842 0 0 cm /Im0 Do Q';
    obj(cid);
    push('<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream\nendobj\n');
    obj(iid);
    push('<< /Type /XObject /Subtype /Image /Width ' + p.w + ' /Height ' + p.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.data.length + ' >>\nstream\n');
    push(p.data);
    push('\nendstream\nendobj\n');
  });
  const total = 2 + 3 * N;
  const xref = len;
  let x = 'xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n';
  for (let id = 1; id <= total; id++) x += String(offs[id]).padStart(10, '0') + ' 00000 n \n';
  push(x + 'trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
  const out = new Uint8Array(len);
  let o = 0;
  parts.forEach((b) => { out.set(b, o); o += b.length; });
  return out;
}
async function makePdf(title, content) {
  const W = 1240, H = 1754; // A4 at about 150 dpi
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const g = cv.getContext('2d');
  const pages = layoutDoc((x, font) => { g.font = font; return g.measureText(x).width; }, title, content, W, H);
  const jpegs = [];
  for (const cmds of pages) {
    drawPage(g, cmds, W, H);
    const blob = await new Promise((res) => cv.toBlob(res, 'image/jpeg', 0.88));
    if (!blob) throw new Error(t('pdf_fail'));
    jpegs.push({ w: W, h: H, data: new Uint8Array(await blob.arrayBuffer()) });
  }
  return new Blob([pdfFromJpegs(jpegs)], { type: 'application/pdf' });
}
function safeFileName(s) {
  const x = String(s || '').replace(/[\\/:*?"<>|\n\r\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40);
  return x || 'matha-mota';
}
async function savePdf(title, content) {
  if (!String(content || '').trim()) { toast(t('pdf_fail')); return; }
  toast(t('pdf_making'));
  try {
    const blob = await makePdf(title || t('pdf_default_title'), content);
    downloadBlob(blob, safeFileName(title) + '.pdf');
    toast(t('pdf_saved'), 5000);
  } catch (e) { toast((e && e.message) || t('pdf_fail'), 5000); }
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
  renderExpenses();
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
  banner('⏰ ' + r.title + late, r);
  notify(t('rm_due'), r.title + late, r.id);
  if (navigator.vibrate) { try { navigator.vibrate([200, 100, 200]); } catch (e) { /* ignore */ } }
  if (settings.autoSpeak) speak(t('rm_due') + ': ' + r.title);
}
function checkReminders() {
  const now = Date.now();
  let changed = false;
  reminders.forEach((r) => {
    if (!r.done && !r.notified && r.at <= now) {
      fireReminder(r);
      const nx = nextOccurrence(r.at, r.repeat, now);
      if (nx) { r.at = nx; r.notified = false; } else { r.notified = true; }
      changed = true;
    }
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
    if (r.repeat === 'daily' || r.repeat === 'weekly') title.appendChild(el('span', 'badge', t(r.repeat === 'daily' ? 'rp_label_daily' : 'rp_label_weekly')));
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
  $('#stWake').value = settings.wakeWord;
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
  $('#stopBtn').onclick = () => { stopSpeak(); if (hf.on) hfResume(); };
  $('#hfBtn').onclick = () => { if (hf.on) stopHandsFree(); else startHandsFree(); };
  $('#vdAddPhoto').onclick = () => $('#vdPhotoInput').click();
  $('#vdPhotoInput').addEventListener('change', onPickSlidePhotos);
  $('#vdAddAudio').onclick = () => $('#vdAudioInput').click();
  $('#vdAudioInput').addEventListener('change', onPickAudio);
  $('#vdGen').onclick = vdGenerate;
  $('#vdMake').onclick = makeVideo;
  $('#vdSave').onclick = saveVideo;
  $('#vdStoryBtn').onclick = vdStory;
  $('#fileBtn').onclick = () => $('#fileInput').click();
  $('#fileInput').addEventListener('change', onPickFile);
  $('#cvOpen').onclick = openConvPanel;
  $('#cvClose').onclick = closeConvPanel;
  $('#cvNew').onclick = newConv;
  $('#cvNewTop').onclick = newConv;
  $('#cvSearch').addEventListener('input', renderConvList);
  $('#convPanel').addEventListener('click', (ev) => { if (ev.target.id === 'convPanel') closeConvPanel(); });
  $('#exForm').onsubmit = (ev) => {
    ev.preventDefault();
    const amount = Number($('#exAmt').value);
    if (!(amount > 0)) return;
    expenses.push({ id: uid(), amount, note: $('#exNote').value.trim().slice(0, 80), date: $('#plDate').value || todayStr(), ts: Date.now() });
    saveExp();
    $('#exAmt').value = '';
    $('#exNote').value = '';
    renderExpenses();
  };
  $('#bkExport').onclick = exportBackup;
  $('#bkImport').onclick = () => $('#bkInput').click();
  $('#bkInput').addEventListener('change', importBackupFile);
  $('#chatInput').addEventListener('input', autoGrow);
  $('#messages').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-act]');
    if (!b) return;
    const m = chat[Number(b.dataset.i)];
    if (!m) return;
    if (b.dataset.act === 'speak') speak(m.text);
    if (b.dataset.act === 'copy') copyText(m.text);
    if (b.dataset.act === 'regen' && m.gen) makeImage(m);
    if (b.dataset.act === 'doc' && m.doc) savePdf(m.doc.title, m.doc.content);
    if (b.dataset.act === 'pdf') {
      const cc = convs.find((x) => x.id === curConv);
      savePdf((cc && cc.title) || titleOf(chat) || t('pdf_default_title'), m.text);
    }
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
    reminders.push({ id: uid(), title, at, done: false, notified: false, repeat: $('#rmRepeat').value || 'none' });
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
  $('#stWake').oninput = (e) => { settings.wakeWord = e.target.value.trim() || DEFAULTS.wakeWord; saveSettings(); };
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
    if (confirm(t('confirm_chat'))) { chat = []; const cc = convs.find((x) => x.id === curConv); if (cc) cc.title = ''; saveChat(); renderChat(); toast(t('cleared')); }
  };
  $('#clearAll').onclick = () => {
    if (!confirm(t('confirm_all'))) return;
    lsKeys().filter((k) => k.indexOf('mm_') === 0).forEach(lsRemove);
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
  document.addEventListener('visibilitychange', async () => {
    if (document.hidden) return;
    checkReminders();
    if (hf.on) { dropWakeLock(hf.lock); hf.lock = await getWakeLock(); if (!hf.busy) hfListen(); }
  });
  setInterval(checkReminders, 10000);
  checkReminders();

  // Home-screen shortcuts: ?action=mic or ?action=handsfree
  const act = new URLSearchParams(location.search).get('action');
  if (act === 'mic' || act === 'handsfree') {
    try { history.replaceState(null, '', location.pathname); } catch (e) { /* ignore */ }
    showTab('chat');
    setTimeout(() => { if (act === 'mic') toggleMic(); else startHandsFree(); }, 600);
  }

  // Service worker (needs https; works on GitHub Pages)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch((e) => console.warn('SW failed', e));
    });
  }
}

window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; });
document.addEventListener('DOMContentLoaded', init);
