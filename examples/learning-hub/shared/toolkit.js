// Reusable learning toolkit: tap (or select) any sentence to Translate, Explain, give an Example,
// Discuss, Quiz, Listen or Shadow it. Works inside Claude (sample, tts, dictation capabilities)
// and outside Claude through fallback.js (browser voice, browser mic, the learner's API key).
// Page setup: window.TK = { topic: 'Topic name', lang: () => 'en' | 'ar', target: () => 'en' | 'de' | 'tr' | 'fr' }
// Optional: a button with id "b-tap" in the page toggles tap to learn.
(function () {
 const CFG = window.TK || {};
 const pageLang = () => (CFG.lang ? CFG.lang() : document.documentElement.lang) === 'ar' ? 'ar' : 'en';
 const target = () => (CFG.target ? CFG.target() : 'en');
 const TNAME = { en: 'American English', de: 'German', tr: 'Turkish', fr: 'French' };
 const LOC = { en: 'en-US', de: 'de-DE', tr: 'tr-TR', fr: 'fr-FR', ar: 'ar-EG' };
 const S = {
  en: { translate: 'Translate', explain: 'Explain simpler', example: 'Example', discuss: 'Discuss', quiz: 'Quiz me', listen: 'Listen', shadow: 'Shadow it', thinking: 'Thinking…', send: 'Send', mic: 'Mic', stop: 'Stop', typeHere: 'Type your answer…', play: 'Play', slow: 'Slow', wbw: 'Word by word', record: 'Record', heard: 'Heard: ', listening: 'Listening…', matched: '% matched', nothing: 'Nothing was heard. Speak a little louder.', noMic: 'The microphone is not available here. Try a Chrome tab or the Claude desktop app.', noAI: 'Claude answers are not available here.', noKey: 'Outside Claude, answers need your API key in Settings.', rate: 'Too many requests. Wait a minute and try again.', oops: 'Something went wrong. Try again.', tapOn: 'Tap to learn is on: tap any sentence.', tapOff: 'Tap to learn is off: select text instead.', shadowHow: '1. Listen. 2. Tap Record and say it. 3. Tap Stop to see the result.' },
  ar: { translate: 'ترجمة', explain: 'اشرحها أبسط', example: 'مثال', discuss: 'ناقش', quiz: 'اسألني', listen: 'استمع', shadow: 'قلّد النطق', thinking: 'بيفكر…', send: 'إرسال', mic: 'مايك', stop: 'إيقاف', typeHere: 'اكتب إجابتك…', play: 'تشغيل', slow: 'ببطء', wbw: 'كلمة كلمة', record: 'سجّل', heard: 'اتسمع: ', listening: 'بيسمع…', matched: '% متطابق', nothing: 'مفيش صوت اتسمع. اتكلم أعلى شوية.', noMic: 'المايك مش متاح هنا. جرّب تاب Chrome أو تطبيق Claude على الكمبيوتر.', noAI: 'إجابات Claude مش متاحة هنا.', noKey: 'برّه Claude، الإجابات محتاجة الـ API key بتاعك في الإعدادات.', rate: 'طلبات كتير. استنى دقيقة وجرّب تاني.', oops: 'حصلت مشكلة. جرّب تاني.', tapOn: 'اضغط واتعلم شغال: اضغط على أي جملة.', tapOff: 'اضغط واتعلم مقفول: حدد النص بدل كده.', shadowHow: '1. اسمع. 2. دوس سجّل وقولها. 3. دوس إيقاف علشان تشوف النتيجة.' }
 };
 const T = k => S[pageLang()][k];
 const AR = /[\u0600-\u06FF]/;
 // ---------- styles and markup ----------
 const css = `#tk-menu{position:fixed;z-index:60;display:none;flex-wrap:wrap;gap:4px;background:var(--ink,#111);color:var(--paper,#fff);border-radius:14px;padding:6px;box-shadow:0 8px 30px rgba(0,0,0,.28);max-width:min(600px,calc(100vw - 24px))}
#tk-menu.show{display:flex}#tk-menu button{min-height:44px;border:0;border-radius:10px;background:none;color:inherit;padding:0 12px;font:600 15px/1 inherit;font-family:inherit;cursor:pointer}
#tk-panel{position:fixed;z-index:70;inset:auto 0 0 0;margin:0 auto;max-width:560px;max-height:82vh;display:none;flex-direction:column;background:var(--paper,#fff);color:var(--ink,#111);border-radius:18px 18px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.3)}
#tk-panel.show{display:flex}@media(min-width:700px){#tk-panel{inset:10vh 0 auto 0;border-radius:18px;max-height:80vh}}
.tk-h{display:flex;align-items:center;gap:10px;padding:12px 14px 8px 18px;border-bottom:1px solid var(--rule,#ddd)}.tk-h h3{flex:1;margin:0;font-size:18px}
.tk-x{min-width:44px;min-height:44px;border-radius:22px;border:0;background:none;font-size:22px;color:inherit;cursor:pointer}
.tk-q{margin:12px 18px 0;padding:8px 12px;border-inline-start:4px solid var(--acc,#0d7680);background:color-mix(in srgb,var(--acc,#0d7680) 8%,transparent);font-size:15px;max-height:120px;overflow:auto}
.tk-b{padding:12px 18px;overflow:auto;flex:1}.tk-ans{white-space:pre-wrap;margin-bottom:6px}.tk-ans div{min-height:1em}
.tk-me{background:color-mix(in srgb,var(--acc2,#990f3d) 10%,transparent);border-radius:10px;padding:8px 12px;margin:10px 0;margin-inline-start:auto;max-width:85%;white-space:pre-wrap}
.tk-row{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 12px}.tk-row button,.tk-f button{min-height:44px;border-radius:22px;border:2px solid var(--rule,#ddd);background:none;color:inherit;padding:0 14px;font:600 14px inherit;font-family:inherit;cursor:pointer}
.tk-wd span{display:inline-block;padding:2px 3px;border-radius:5px;margin:1px;font-size:19px}.tk-wd span.on{background:color-mix(in srgb,var(--acc,#0d7680) 30%,transparent)}
.tk-wd span.ok{color:var(--acc,#0d7680);font-weight:800}.tk-wd span.miss{color:var(--acc2,#990f3d);text-decoration:line-through}
.tk-f{display:none;gap:6px;padding:10px 12px;border-top:1px solid var(--rule,#ddd);align-items:flex-end}.tk-f.show{display:flex}
.tk-f textarea{flex:1;font:inherit;font-size:16px;min-height:44px;max-height:120px;border-radius:12px;border:2px solid var(--rule,#ddd);background:var(--bg,#fff);color:inherit;padding:9px 12px;resize:none}
.tk-err{color:var(--acc2,#990f3d);font-weight:600}.tk-mute{color:var(--soft,#666);font-size:14px}.tk-score{font-size:28px;font-weight:800;color:var(--acc,#0d7680)}
.tk-flash{background:color-mix(in srgb,var(--acc,#0d7680) 22%,transparent);border-radius:6px}
#tk-toast{position:fixed;z-index:80;inset-inline:12px;bottom:16px;margin:0 auto;max-width:520px;background:var(--ink,#111);color:var(--paper,#fff);border-radius:12px;padding:10px 14px;font-size:14px;display:none}#tk-toast.show{display:block}`;
 const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
 const wrap = document.createElement('div');
 wrap.innerHTML = `<div id="tk-menu" role="toolbar" aria-label="Learning tools"></div>
<div id="tk-panel" role="dialog" aria-modal="true" aria-labelledby="tk-title"><div class="tk-h"><h3 id="tk-title"></h3><button class="tk-x" id="tk-x" aria-label="Close">×</button></div><div class="tk-q" id="tk-q" dir="auto"></div><div class="tk-b" id="tk-b"></div>
<form class="tk-f" id="tk-f"><textarea id="tk-in" rows="1" dir="auto"></textarea><button type="button" id="tk-mic" hidden data-mic="1"></button><button type="submit" id="tk-send"></button></form></div><div id="tk-toast" role="status"></div>`;
 document.body.appendChild(wrap);
 const $ = id => document.getElementById(id), menu = $('tk-menu'), panel = $('tk-panel'), body = $('tk-b');
 const ACTS = ['translate', 'explain', 'example', 'discuss', 'quiz', 'listen', 'shadow'];
 let avail = new Set(ACTS);
 function labels() {
  menu.innerHTML = ACTS.filter(a => avail.has(a)).map(a => `<button data-a="${a}">${T(a)}</button>`).join('');
  $('tk-send').textContent = T('send'); $('tk-mic').textContent = micOn ? T('stop') : T('mic'); $('tk-in').placeholder = T('typeHere');
 }
 let tt = 0; const toast = m => { const t = $('tk-toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3000); };
 // ---------- capabilities ----------
 const inClaude = !!(window.claude && window.claude.use), FB = window.FALLBACK;
 const use = n => (inClaude ? Promise.resolve(window.claude.use(n)).catch(() => null) : Promise.resolve(null)).then(c => c || (FB ? (n === 'tts' ? FB.tts() : n === 'dictation' && !inClaude ? FB.dictation() : n === 'sample' && !inClaude ? FB.sample : null) : null));
 let SAMPLE = null, TTS = null, DIC = null, micOn = false, onPart = null, onFin = null, mode = '', msgs = [], sel = '', sec = '', busy = false;
 use('sample').then(s => { SAMPLE = s; if (!s) { ['translate', 'explain', 'example', 'discuss', 'quiz'].forEach(a => avail.delete(a)); labels(); } });
 use('tts').then(t => { TTS = t; if (!t) { avail.delete('listen'); avail.delete('shadow'); labels(); return; } t.onLine(({ id }) => { if (!id || id[0] !== 'w') return; document.querySelectorAll('.tk-wd span.on').forEach(x => x.classList.remove('on')); const el = document.querySelector(`.tk-wd span[data-w="${id}"]`); el && el.classList.add('on'); }); });
 use('dictation').then(d => { DIC = d; if (!d) return; $('tk-mic').hidden = false; d.onPartial(({ text }) => onPart && onPart(text)); d.onFinal(({ text }) => onFin && onFin(text)); d.onState(({ state }) => { micOn = state === 'listening'; document.querySelectorAll('[data-mic]').forEach(b => b.textContent = micOn ? T('stop') : (b.dataset.mic === 'rec' ? T('record') : T('mic'))); }); });
 // ---------- picking a sentence: tap or select ----------
 let tapOn = (() => { try { return localStorage.getItem('tk-tap') !== 'off'; } catch (e) { return true; } })(), tapAt = 0;
 const tapBtn = $('b-tap');
 function tapUI() { if (tapBtn) { tapBtn.classList.toggle('on', tapOn); tapBtn.setAttribute('aria-pressed', String(tapOn)); } }
 if (tapBtn) tapBtn.addEventListener('click', () => { tapOn = !tapOn; try { localStorage.setItem('tk-tap', tapOn ? 'on' : 'off'); } catch (e) {} tapUI(); toast(tapOn ? T('tapOn') : T('tapOff')); });
 tapUI();
 const END = /[.!?؟]/;
 function sentenceAt(x, y, el) {
  let node = null, off = 0;
  if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (r) { node = r.startContainer; off = r.startOffset; } }
  else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (p) { node = p.offsetNode; off = p.offset; } }
  const whole = (el.innerText || el.textContent || '').trim();
  if (!node || node.nodeType !== 3 || !el.contains(node)) return whole;
  const t = node.textContent; let a = off, b = off;
  while (a > 0 && !END.test(t[a - 1])) a--; while (b < t.length && !END.test(t[b])) b++;
  const out = t.slice(a, Math.min(t.length, b + 1)).trim(); return out.length > 3 ? out : whole;
 }
 const ctxOf = el => { const h = el.closest('[data-sec],section,header,main'); return h ? (h.innerText || h.textContent || '').replace(/\s+/g, ' ').slice(0, 1500) : ''; };
 function showMenu(r) {
  labels(); menu.classList.add('show');
  const mw = menu.offsetWidth, mh = menu.offsetHeight;
  if (innerWidth < 600) { menu.style.left = '12px'; menu.style.right = 'auto'; menu.style.top = 'auto'; menu.style.bottom = '12px'; }
  else { let top = r.bottom + 10; if (top + mh > innerHeight - 8) top = Math.max(8, r.top - mh - 10); menu.style.bottom = 'auto'; menu.style.top = top + 'px'; menu.style.left = Math.max(8, Math.min(innerWidth - mw - 8, r.left)) + 'px'; }
 }
 const SKIP = 'button,a,input,textarea,select,label,nav,iframe,pre,svg,.pop,#tk-panel,#tk-menu,[data-tk-skip]';
 document.addEventListener('click', e => {
  if (!tapOn || panel.classList.contains('show') || e.target.closest(SKIP)) return;
  const s = getSelection(); if (s && s.toString().trim()) return;
  const el = e.target.closest('p,li,h1,h2,h3,td,th,blockquote,figcaption,[data-tk]');
  if (!el) { menu.classList.remove('show'); return; }
  const txt = sentenceAt(e.clientX, e.clientY, el); if (!txt || txt.length < 2) return;
  sel = txt.slice(0, 1500); sec = ctxOf(el);
  document.querySelectorAll('.tk-flash').forEach(x => x.classList.remove('tk-flash')); el.classList.add('tk-flash'); setTimeout(() => el.classList.remove('tk-flash'), 1200);
  tapAt = Date.now(); showMenu(el.getBoundingClientRect());
 });
 let selT = 0;
 document.addEventListener('selectionchange', () => { clearTimeout(selT); selT = setTimeout(() => {
  const s = getSelection(), txt = (s && s.toString() || '').trim();
  if (!txt || txt.length < 2 || !s.rangeCount) { if (Date.now() - tapAt > 900) menu.classList.remove('show'); return; }
  const n = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement);
  if (!n || n.closest('#tk-panel,#tk-menu,textarea,input')) return;
  sel = txt.slice(0, 1500); sec = ctxOf(n); showMenu(s.getRangeAt(0).getBoundingClientRect());
 }, 280); });
 menu.addEventListener('pointerdown', e => e.preventDefault());
 menu.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; menu.classList.remove('show'); open(b.dataset.a); });
 document.addEventListener('pointerdown', e => {
  if (panel.classList.contains('show') && !e.target.closest('#tk-panel,#tk-menu')) close();
  else if (menu.classList.contains('show') && !e.target.closest('#tk-menu')) setTimeout(() => { const s = getSelection(); if ((!s || !s.toString().trim()) && Date.now() - tapAt > 400) menu.classList.remove('show'); }, 250);
 });
 addEventListener('keydown', e => { if (e.key === 'Escape') { close(); menu.classList.remove('show'); } });
 // ---------- prompts ----------
 const who = () => `Topic: ${CFG.topic || document.title}. Learner: a software engineer with 2 years at a payments (FinTech) company, a native Egyptian Arabic speaker learning ${TNAME[target()]}. The page is shown in ${pageLang() === 'ar' ? 'Arabic' : 'English'}.`;
 const replyIn = () => pageLang() === 'ar' ? 'Reply in Egyptian Arabic, keeping technical terms in English.' : 'Reply in clear, simple English.';
 const corner = () => `If the learner writes in ${TNAME[target()]} and makes mistakes, end with a line starting "Language corner:" with a corrected, more natural version.`;
 function open(a) {
  stopAll(); mode = a; msgs = []; $('tk-title').textContent = T(a); $('tk-q').textContent = sel; body.innerHTML = '';
  $('tk-f').classList.toggle('show', a === 'discuss' || a === 'quiz'); $('tk-in').value = '';
  panel.classList.add('show'); $('tk-x').focus();
  const base = `${who()}\n\nSection context:\n"""${sec}"""\n\nSelected text:\n"""${sel}"""\n\n`;
  const tl = TNAME[target()];
  if (a === 'translate') one(`${who()}\n\nSelected text:\n"""${sel}"""\n\nTranslate it. Plain text, no markdown, exactly these labeled lines:\n` + (AR.test(sel) ? `English: <accurate translation>\n` : `Arabic (Egyptian): <natural Egyptian Arabic, technical terms kept in English>\n`) + (target() === 'en' ? 'Simpler English: <same meaning, simpler words>\nMore formal: <formal version>\nMore natural (American): <how an American engineer would say it>\n' : `${tl}: <natural translation>\n${tl}, simpler: <simpler version>\nPronunciation: <simple hint for the hardest words>\n`) + 'Key term: <one technical term> = <short Arabic meaning>');
  else if (a === 'explain') one(base + `Explain the selected text in plain words in under 130 words, then one tiny concrete example. ${replyIn()} Plain text, no markdown.`);
  else if (a === 'example') one(base + `Give ONE concrete example: a short Java snippet or a payments/FinTech scenario, under 150 words, then one sentence on why it matters. ${replyIn()} Plain text.`);
  else if (a === 'discuss') { msgs = [{ role: 'user', content: base + `You are the learner's tutor in a short discussion of the selected text. ${replyIn()} Every reply: plain text, under 140 words, answer or explain, then ask ONE follow-up question that checks understanding; push back when the learner is wrong. ${corner()} Begin: explain the key idea in 2-3 sentences and ask your first question.` }]; chat(); }
  else if (a === 'quiz') { msgs = [{ role: 'user', content: base + `Quiz the learner on the selected text. ${replyIn()} Ask ONE question now (options A-D or short answer), without the answer. Plain text. When they answer: say if it is right, explain why in under 90 words, ${corner()} then ask a slightly harder question.` }]; chat(); }
  else if (a === 'listen') listenUI();
  else if (a === 'shadow') shadowUI();
 }
 function close() { stopAll(); panel.classList.remove('show'); mode = ''; }
 $('tk-x').onclick = close;
 function stopAll() { try { TTS && TTS.stop(); } catch (e) {} if (micOn && DIC) DIC.stop().catch(() => {}); }
 // ---------- answers ----------
 function ansEl() { const w = document.createElement('div'), a = document.createElement('div'); a.className = 'tk-ans'; w.appendChild(a); body.appendChild(w); return { w, a }; }
 function fill(a, text) { a.textContent = ''; text.split('\n').forEach(l => { const d = document.createElement('div'); d.textContent = l; d.dir = 'auto'; a.appendChild(d); }); }
 function btn(label, fn) { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = fn; return b; }
 function say(text, rate, lang) { if (!TTS) return; TTS.speak(text.slice(0, 2000), { rate: rate || 1, language: lang || (AR.test(text) ? 'ar' : target()) }).catch(() => {}); }
 function ears(w, text) {
  if (!TTS) return; const ls = text.split('\n').map(l => l.trim()).filter(Boolean);
  const lat = ls.filter(l => !AR.test(l)).map(l => l.replace(/^[^:]{1,40}:\s*/, '')).join('\n'), ar = ls.filter(l => AR.test(l)).join('\n');
  const r = document.createElement('div'); r.className = 'tk-row';
  if (lat) r.append(btn('▶ ' + T('listen'), () => say(lat, 1, 'en')), btn(T('slow'), () => say(lat, 0.75, 'en')));
  if (ar) r.append(btn('▶ العربية', () => say(ar, 1, 'ar')));
  w.appendChild(r);
 }
 const err = e => { const c = e && e.code; return c === 'rate_limited' ? T('rate') : c === 'no_key' ? T('noKey') : c === 'not_granted' ? T('noAI') : T('oops'); };
 async function ask(input, a) {
  if (!SAMPLE) { fill(a, T('noAI')); return null; }
  busy = true; a.textContent = T('thinking');
  try { const r = await SAMPLE(input, { modelTier: 'default', cache: false, onText: ({ text }) => fill(a, text) }); fill(a, r.text); return r.text; }
  catch (e) { a.textContent = ''; const d = document.createElement('div'); d.className = 'tk-err'; d.textContent = err(e); a.appendChild(d); return null; }
  finally { busy = false; }
 }
 async function one(p) { const { w, a } = ansEl(); const t = await ask(p, a); if (t) ears(w, t); }
 async function chat() { const { w, a } = ansEl(); const t = await ask(msgs, a); if (t) { msgs.push({ role: 'assistant', content: t }); ears(w, t); } else if (msgs.length > 1 && msgs.at(-1).role === 'user') msgs.pop(); body.scrollTop = body.scrollHeight; }
 $('tk-f').addEventListener('submit', e => { e.preventDefault(); const v = $('tk-in').value.trim(); if (!v || busy) return; if (micOn && DIC) DIC.stop().catch(() => {}); const m = document.createElement('div'); m.className = 'tk-me'; m.textContent = v; m.dir = 'auto'; body.appendChild(m); $('tk-in').value = ''; msgs.push({ role: 'user', content: v }); chat(); });
 $('tk-in').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('tk-f').requestSubmit(); } });
 $('tk-mic').onclick = () => { if (!DIC) return; if (micOn) { DIC.stop().catch(() => {}); return; } let acc = $('tk-in').value ? $('tk-in').value + ' ' : ''; onPart = t => { $('tk-in').value = acc + t; }; onFin = t => { acc += t + ' '; $('tk-in').value = acc; }; window.__dlang = LOC[target()]; DIC.start().catch(() => {}); };
 // ---------- listen and shadow ----------
 const words = t => t.split(/\s+/).filter(Boolean);
 function wordRow(t) { const box = document.createElement('div'); box.className = 'tk-wd'; box.dir = 'auto'; words(t).forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; s.dataset.w = 'w' + i; box.append(s, ' '); }); return box; }
 function sayWords(t, rate) { if (!TTS) return; const lg = AR.test(t) ? 'ar' : 'en'; TTS.speak(words(t).slice(0, 300).map((w, i) => ({ text: w, id: 'w' + i, language: lg })), { rate }).catch(() => {}); }
 function listenUI() {
  body.appendChild(wordRow(sel)); const r = document.createElement('div'); r.className = 'tk-row';
  r.append(btn(T('play'), () => say(sel, 1)), btn(T('slow'), () => say(sel, 0.7)), btn(T('wbw'), () => sayWords(sel, 0.8)), btn(T('stop'), () => { try { TTS && TTS.stop(); } catch (e) {} }));
  body.appendChild(r); say(sel, 1);
 }
 const norm = t => t.toLowerCase().replace(/[^\p{L}\p{N}'\s]/gu, ' ').split(/\s+/).filter(Boolean);
 function lcs(a, b) { const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)); for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]); const hit = new Array(m).fill(false); let i = 0, j = 0; while (i < m && j < n) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; } return hit; }
 function shadowUI() {
  const tgt = sel.slice(0, 400); const p = document.createElement('p'); p.className = 'tk-mute'; p.textContent = T('shadowHow'); body.appendChild(p);
  const wr = wordRow(tgt); body.appendChild(wr); const heard = document.createElement('p'); heard.className = 'tk-mute'; const res = document.createElement('div'); let got = '';
  const rec = btn(T('record'), () => {
   if (!DIC) { heard.textContent = T('noMic'); return; }
   if (micOn) { DIC.stop().then(grade).catch(grade); return; }
   got = ''; heard.textContent = T('listening'); res.textContent = '';
   onPart = t => { heard.textContent = T('heard') + got + t; }; onFin = t => { got += t + ' '; heard.textContent = T('heard') + got; };
   window.__dlang = AR.test(tgt) ? 'ar-EG' : 'en-US'; DIC.start().catch(() => { heard.textContent = T('noMic'); });
  }); rec.dataset.mic = 'rec';
  const r = document.createElement('div'); r.className = 'tk-row'; r.append(btn(T('listen'), () => say(tgt, 1)), btn(T('slow'), () => sayWords(tgt, 0.75)), rec);
  body.append(r, heard, res);
  async function grade() {
   const tw = words(tgt), tn = tw.map(w => norm(w).join('')), hit = lcs(tn, norm(got)), spans = wr.querySelectorAll('span'); let ok = 0; const miss = [];
   spans.forEach((s, i) => { s.classList.remove('on', 'ok', 'miss'); if (!tn[i]) return; if (hit[i]) { s.classList.add('ok'); ok++; } else { s.classList.add('miss'); miss.push(tw[i]); } });
   res.textContent = ''; const sc = document.createElement('div'); sc.className = 'tk-score'; sc.textContent = Math.round(ok / Math.max(1, tn.filter(Boolean).length) * 100) + T('matched'); res.appendChild(sc);
   if (!got.trim()) { const m = document.createElement('p'); m.className = 'tk-mute'; m.textContent = T('nothing'); res.appendChild(m); return; }
   const { w, a } = ansEl(); res.appendChild(w);
   const t = await ask(`The learner (native Egyptian Arabic speaker) read this aloud.\nTarget: "${tgt}"\nHeard: "${got.trim()}"\nMissed: ${miss.join(', ') || 'none'}\n\nIn under 80 words, plain text: give ONE specific pronunciation tip for the missed words (flap T, linking, stress, schwa, th), or if none were missed, one tip to sound more natural. ${replyIn()}`, a);
   if (t) ears(w, t);
  }
 }
 document.addEventListener('langchange', labels);
 window.toolkitOpen = (a, text, context) => { sel = text; sec = context || ''; open(a); };
 labels();
})();
