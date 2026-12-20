// Shared features bar for every hub page: language (data-en / data-ar text), learning language,
// style (palette, mode, size), contents, narration of [data-read] elements, toast, reading progress.
window.HUB = (function () {
 const LS = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
 const H = {
  LS,
  lang: LS.get('hub-lang', (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en'),
  target: LS.get('hub-target', 'en'),
  L: (en, ar) => H.lang === 'ar' ? ar : en,
  esc: s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
 };
 const $ = id => document.getElementById(id);
 const PALS = { modern: ['#f4f6fb', '#2563eb', '#e11d48'], rose: ['#ffe3dc', '#0d7680', '#990f3d'], ocean: ['#e3eef7', '#1f5fa8', '#c2410c'], forest: ['#e6efe4', '#2f6b3a', '#9a3412'], sand: ['#f4ecdf', '#8a5a00', '#7c2d92'], mono: ['#ffffff', '#e4002b', '#111111'] };
 const PN = { modern: ['Modern', 'حديث'], rose: ['Classic rose', 'وردي كلاسيك'], ocean: ['Ocean', 'محيط'], forest: ['Forest', 'غابة'], sand: ['Sand', 'رملي'], mono: ['Mono', 'أبيض وأسود'] };
 const TL = { en: ['English', 'الإنجليزي'], de: ['German', 'الألماني'], tr: ['Turkish', 'التركي'], fr: ['French', 'الفرنساوي'] };
 let pal = LS.get('hub-pal', 'modern'), mode = LS.get('hub-mode', 'auto'), scale = +LS.get('hub-scale', '1');
 function i18n() {
  const r = document.documentElement; r.lang = H.lang; r.dir = H.lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-en]').forEach(el => { const v = el.dataset[H.lang] || el.dataset.en; if (el.dataset.attr) el.setAttribute(el.dataset.attr, v); else el.textContent = v; });
  if ($('b-lang-t')) $('b-lang-t').textContent = H.lang === 'ar' ? 'English' : 'العربية';
  if ($('sw')) $('sw').innerHTML = Object.entries(PALS).map(([k, c]) => `<button data-p="${k}"><i>${c.map(x => `<b style="background:${x}"></b>`).join('')}</i>${PN[k][H.lang === 'ar' ? 1 : 0]}</button>`).join('');
  if ($('mode')) $('mode').innerHTML = [['auto', 'Auto', 'تلقائي'], ['light', 'Light', 'فاتح'], ['dark', 'Dark', 'غامق']].map(m => `<button data-m="${m[0]}">${H.L(m[1], m[2])}</button>`).join('');
  const NATIVE = { en: 'English', de: 'Deutsch', tr: 'Türkçe', fr: 'Français' };
  if ($('learnsel')) $('learnsel').innerHTML = Object.entries(TL).map(([k, n]) => `<button data-l="${k}"><span>${n[H.lang === 'ar' ? 1 : 0]} <small>· ${NATIVE[k]}</small></span></button>`).join('');
  style();
 }
 function style() {
  const r = document.documentElement; r.dataset.pal = pal; if (mode === 'auto') r.removeAttribute('data-mode'); else r.dataset.mode = mode; r.style.setProperty('--scale', scale);
  document.querySelectorAll('#sw button').forEach(b => b.classList.toggle('on', b.dataset.p === pal));
  document.querySelectorAll('#mode button').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
  document.querySelectorAll('#size button').forEach(b => b.classList.toggle('on', +b.dataset.s === scale));
  document.querySelectorAll('#learnsel button').forEach(b => b.classList.toggle('on', b.dataset.l === H.target));
  if ($('b-learn-t')) $('b-learn-t').textContent = H.L('Practice: ', 'بتتعلم: ') + TL[H.target][H.lang === 'ar' ? 1 : 0];
 }
 function setLang(l) { H.lang = l; LS.set('hub-lang', l); i18n(); stopRead(); document.dispatchEvent(new Event('langchange')); }
 H.setLang = setLang;
 // toast
 const toastEl = document.createElement('div'); toastEl.id = 'hub-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl);
 let tt = 0; H.toast = m => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), Math.max(3000, m.length * 45)); };
 // popovers: any button with aria-controls="<pop id>" and class fb
 const pops = [...document.querySelectorAll('.fb[aria-controls]')];
 H.closePops = except => pops.forEach(b => { const p = $(b.getAttribute('aria-controls')); if (p && p.id !== except) { p.classList.remove('show'); b.setAttribute('aria-expanded', 'false'); } });
 pops.forEach(b => b.addEventListener('click', () => { const p = $(b.getAttribute('aria-controls')); const open = !p.classList.contains('show'); H.closePops(p.id); p.classList.toggle('show', open); b.setAttribute('aria-expanded', String(open)); }));
 document.addEventListener('pointerdown', e => { if (!e.target.closest('.pop,.fbar')) H.closePops(); });
 addEventListener('keydown', e => { if (e.key === 'Escape') H.closePops(); });
 document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('.plist a')) H.closePops();
  const p = t.closest('#sw button'); if (p) { pal = p.dataset.p; LS.set('hub-pal', pal); style(); }
  const m = t.closest('#mode button'); if (m) { mode = m.dataset.m; LS.set('hub-mode', mode); style(); }
  const s = t.closest('#size button'); if (s) { scale = +s.dataset.s; LS.set('hub-scale', String(scale)); style(); }
  const l = t.closest('#learnsel button'); if (l) { H.target = l.dataset.l; LS.set('hub-target', H.target); style(); H.closePops(); const nm = TL[H.target][H.lang === 'ar' ? 1 : 0]; H.toast(H.L(`Now practicing ${nm}. Translations, the Tutor, the Language corner and the practice card use ${nm}. The page itself stays in English.`, `دلوقتي بتتمرن على ${nm}. الترجمة والمدرّس وركن اللغة وكارت التمرين بيستخدموا ${nm}. الصفحة نفسها بتفضل زي ما هي.`)); document.dispatchEvent(new Event('targetchange')); }
 });
 if ($('b-lang')) $('b-lang').addEventListener('click', () => setLang(H.lang === 'en' ? 'ar' : 'en'));
 addEventListener('scroll', () => { const h = document.documentElement, pr = $('prog'); if (pr) pr.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });
 // voice
 const inClaude = !!(window.claude && window.claude.use), FB = window.FALLBACK;
 H.use = n => (inClaude ? Promise.resolve(window.claude.use(n)).catch(() => null) : Promise.resolve(null)).then(c => c || (FB ? (n === 'tts' ? FB.tts() : n === 'dictation' && !inClaude ? FB.dictation() : n === 'sample' && !inClaude ? FB.sample : null) : null));
 let TTS = null, readTok = 0, state = 'idle';
 H.tts = H.use('tts').then(t => { TTS = t; if (!t && $('b-listen')) $('b-listen').hidden = true; return t; });
 H.say = (text, rate, lang) => { if (!TTS) return Promise.resolve(); return TTS.speak(text.slice(0, 2000), { rate: rate || 1, language: lang || (/[\u0600-\u06FF]/.test(text) ? 'ar' : 'en') }).catch(() => {}); };
 function listenUI() { const t = $('b-listen-t'), i = $('b-listen-i'); if (!t) return; t.textContent = state === 'speaking' ? H.L('Pause', 'إيقاف مؤقت') : state === 'paused' ? H.L('Resume', 'كمّل') : H.L('Listen', 'استمع'); i.setAttribute('d', state === 'speaking' ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z'); }
 function clear() { document.querySelectorAll('.reading').forEach(x => x.classList.remove('reading')); }
 function stopRead() { readTok++; state = 'idle'; try { TTS && TTS.stop(); } catch (e) {} clear(); listenUI(); }
 async function readAll(root) {
  if (!TTS) { H.toast(H.L('Voice is not available here.', 'الصوت مش متاح هنا.')); return; }
  const my = ++readTok; state = 'speaking'; listenUI();
  const els = [...(root || document).querySelectorAll('[data-read]')].filter(el => el.offsetParent !== null || !('offsetParent' in el));
  for (const el of els) {
   if (my !== readTok) return;
   clear(); el.classList.add('reading'); el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
   const txt = (el.innerText || el.textContent || '').trim(); if (!txt) continue;
   try { await TTS.speak(txt.slice(0, 2000), { rate: +LS.get('hub-rate', '1'), language: H.lang }); } catch (e) { if (my === readTok) stopRead(); return; }
  }
  if (my === readTok) { state = 'idle'; clear(); listenUI(); }
 }
 H.readAll = readAll; H.stopRead = stopRead;
 if ($('b-listen')) $('b-listen').addEventListener('click', () => {
  if (state === 'speaking') { TTS.pause(); state = 'paused'; listenUI(); }
  else if (state === 'paused') { TTS.resume(); state = 'speaking'; listenUI(); }
  else readAll();
 });
 document.addEventListener('langchange', listenUI);
 // download helper
 const DLP = inClaude ? Promise.resolve(window.claude.use('downloads')).catch(() => null) : Promise.resolve(null);
 H.download = async (name, data, type) => {
  const msg = {
   saved: ['Saved. Check your Downloads folder (on a phone: your Files app or the share sheet).', 'اتحفظ. شوف فولدر الـ Downloads (على الموبايل: تطبيق الملفات أو قايمة المشاركة).'],
   declined: ['Download cancelled.', 'التنزيل اتلغى.'],
   host: ['This app cannot save files. Open the hub in a web browser on a computer (claude.ai), then tap Download again. The same file is also in our chat.', 'التطبيق ده مش بيقدر يحفظ ملفات. افتح الـ hub من متصفح على الكمبيوتر (claude.ai) ودوس تنزيل تاني. ونفس الملف موجود في الشات بتاعنا.'],
   busy: ['Another download is waiting for your answer. Finish it, then try again.', 'فيه تنزيل تاني مستني ردك. خلّصه وجرّب تاني.'],
   off: ['Downloads are not available in this view. Open the hub at claude.ai in a web browser and try again. The same file is also in our chat.', 'التنزيل مش متاح هنا. افتح الـ hub من claude.ai في المتصفح وجرّب تاني. ونفس الملف موجود في الشات بتاعنا.'],
   fail: ['Download failed: ', 'التنزيل فشل: ']
  };
  const say = k => H.toast(H.L(msg[k][0], msg[k][1]));
  try {
   if (inClaude) {
    const DL = await DLP; if (!DL) { say('off'); return; }
    await DL.save({ filename: name, data }); say('saved');
   } else {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: type || 'text/plain' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); say('saved');
   }
  } catch (e) {
   const c = e && e.code;
   if (c === 'declined') say('declined'); else if (c === 'host_unavailable') say('host'); else if (c === 'rate_limited') say('busy');
   else if (['unavailable', 'not_granted', 'capability_disabled', 'capability_removed'].includes(c)) say('off');
   else H.toast(H.L(msg.fail[0], msg.fail[1]) + (c || (e && e.message) || 'unknown'));
  }
 };
 i18n(); listenUI();
 return H;
})();
window.TK = window.TK || {};
window.TK.lang = () => HUB.lang;
window.TK.target = () => HUB.target;
// settings: API key for the downloaded file
(function () {
 const $ = id => document.getElementById(id); if (!$('p-set')) return;
 const inClaude = !!(window.claude && window.claude.use), FB = window.FALLBACK;
 function fill() {
  $('set-mode').textContent = inClaude ? HUB.L('You are inside Claude: voice, microphone, the toolkit and the Tutor work with no setup.', 'إنت جوه Claude: الصوت والمايك والأدوات والمدرّس شغالين من غير إعداد.') : HUB.L('You are using the downloaded file. Voice uses your browser. For Claude answers (toolkit and Tutor), add your API key.', 'إنت بتستخدم الملف المتنزل. الصوت من المتصفح. علشان إجابات Claude (الأدوات والمدرّس) ضيف الـ API key بتاعك.');
  $('set-key').hidden = inClaude; if (FB) $('apikey').value = FB.LS.get('logic-apikey');
 }
 $('b-set').addEventListener('click', fill);
 $('set-save').addEventListener('click', () => { FB && FB.LS.set('logic-apikey', $('apikey').value.trim()); HUB.toast(HUB.L('Saved.', 'اتحفظ.')); });
 $('set-clear').addEventListener('click', () => { FB && FB.LS.set('logic-apikey', ''); $('apikey').value = ''; HUB.toast(HUB.L('Key removed.', 'الـ key اتمسح.')); });
 document.addEventListener('langchange', fill); fill();
})();
