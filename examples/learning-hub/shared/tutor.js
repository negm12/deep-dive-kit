// Tutor: an AI you talk with inside the page. Needs a button #b-tutor and window.TUTOR =
// { name, key, context: () => string, modes: [...optional], start: 'mode id' }.
// Replies may end with "ACTION: goto <element-id>"; the page shows a "Show me" button for it.
(function () {
 const C = window.TUTOR || {}, H = window.HUB, L = (e, a) => H ? H.L(e, a) : e;
 const TNAME = { en: 'American English', de: 'German', tr: 'Turkish', fr: 'French' }, LOC = { en: 'en-US', de: 'de-DE', tr: 'tr-TR', fr: 'fr-FR' };
 const MODES = C.modes || [
  { id: 'ask', en: 'Ask me anything', ar: 'اسأل أي حاجة', p: 'Answer the learner\'s questions about this page. Start by greeting them in one line and asking what they want to understand.' },
  { id: 'quiz', en: 'Quiz me', ar: 'اسألني', p: 'Quiz the learner on this page, one question at a time, mixing easy and hard. Start with the first question now.' },
  { id: 'interview', en: 'Interview me', ar: 'اعملي interview', p: 'Play a senior engineer interviewing the learner about this page. Ask one realistic interview question at a time, dig deeper with follow-ups, and score each answer out of 5 with one line on what a strong answer adds. Start now.' },
  { id: 'debate', en: 'Debate', ar: 'ناقشني', p: 'Take a clear, defensible position on a trade-off from this page that the learner may disagree with, and argue it. Push back on weak arguments; concede good ones. Start by stating your position in two sentences and asking for their view.' },
  { id: 'explain', en: 'Explain it back', ar: 'اشرحهالي', p: 'Ask the learner to explain one concept from this page in their own words. Then point out exactly what is missing or wrong, and ask them to try again. Start by naming the concept.' }
 ];
 const css = `#tu{position:fixed;z-index:65;inset:auto 0 0 0;max-height:86vh;display:none;flex-direction:column;background:var(--paper);color:var(--ink);border-radius:18px 18px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.3)}
#tu.show{display:flex}@media(min-width:900px){#tu{inset:70px 12px 12px auto;width:420px;max-height:none;border-radius:18px}}
#tu .h{display:flex;align-items:center;gap:8px;padding:10px 12px 8px 16px;border-bottom:1px solid var(--rule)}#tu .h b{flex:1;font-size:17px}
#tu .x{min-width:44px;min-height:44px;border:0;background:none;font-size:22px;border-radius:22px}
#tu .m{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;border-bottom:1px solid var(--rule);scrollbar-width:none}
#tu .m button{flex:none;min-height:40px;border-radius:20px;border:2px solid var(--rule);background:none;padding:0 12px;font-size:13px;font-weight:600}
#tu .m button.on{border-color:var(--acc);color:var(--acc)}
#tu .log{flex:1;overflow:auto;padding:12px 16px}
#tu .a{white-space:pre-wrap;margin:6px 0 4px}#tu .a div{min-height:1em}
#tu .u{white-space:pre-wrap;background:color-mix(in srgb,var(--acc2) 10%,transparent);border-radius:10px;padding:8px 12px;margin:10px 0;margin-inline-start:auto;max-width:88%}
#tu .r{display:flex;gap:6px;flex-wrap:wrap;margin:2px 0 10px}#tu .r button{min-height:38px;border-radius:19px;border:2px solid var(--rule);background:none;padding:0 12px;font-size:13px;font-weight:600}
#tu .r button.go{border-color:var(--acc);color:var(--acc)}
#tu form{display:flex;gap:6px;padding:10px 12px;border-top:1px solid var(--rule);align-items:flex-end}
#tu textarea{flex:1;font:inherit;font-size:16px;min-height:44px;max-height:120px;border-radius:12px;border:2px solid var(--rule);background:var(--bg);color:var(--ink);padding:9px 12px;resize:none}
#tu form button{min-height:44px;border-radius:22px;border:2px solid var(--rule);background:none;padding:0 12px;font-weight:600}
#tu form .send{background:var(--acc);border-color:var(--acc);color:light-dark(#fff,#111)}
#tu .tm{font-variant-numeric:tabular-nums;font-weight:700;color:var(--acc2);font-size:14px}
.tu-hl{outline:3px solid var(--acc);outline-offset:4px;border-radius:8px;transition:outline-color .6s}`;
 const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
 const p = document.createElement('div'); p.id = 'tu'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Tutor');
 p.innerHTML = `<div class="h"><b id="tu-t"></b><span class="tm" id="tu-tm"></span><button class="x" id="tu-new" title="New conversation" aria-label="New conversation">↺</button><button class="x" id="tu-x" aria-label="Close">×</button></div><div class="m" id="tu-m"></div><div class="log" id="tu-log" aria-live="polite"></div><form id="tu-f"><textarea id="tu-in" rows="1" dir="auto"></textarea><button type="button" id="tu-mic" hidden data-mic="1"></button><button type="submit" class="send" id="tu-send"></button></form>`;
 document.body.appendChild(p);
 const $ = id => document.getElementById(id), log = $('tu-log');
 const KEY = 'tutor-' + (C.key || location.pathname);
 let st = { mode: C.start || 'ask', msgs: [] }; try { st = JSON.parse(localStorage.getItem(KEY)) || st; } catch (e) {}
 const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ mode: st.mode, msgs: st.msgs.slice(-40) })); } catch (e) {} };
 let SAMPLE = null, TTS = null, DIC = null, busy = false, micOn = false, timer = 0, t0 = 0;
 const use = n => H ? H.use(n) : Promise.resolve(null);
 use('sample').then(x => SAMPLE = x); use('tts').then(x => TTS = x);
 use('dictation').then(d => { DIC = d; if (!d) return; $('tu-mic').hidden = false; d.onFinal(({ text }) => { if (micOn) { const ta = $('tu-in'); ta.value = (ta.value ? ta.value + ' ' : '') + text; } }); d.onState(({ state }) => { micOn = state === 'listening'; labels(); }); });
 function labels() {
  $('tu-t').textContent = (C.name || L('Tutor', 'المدرّس'));
  $('tu-m').innerHTML = MODES.map(m => `<button data-m="${m.id}" class="${m.id === st.mode ? 'on' : ''}">${H ? H.esc(H.L(m.en, m.ar)) : m.en}</button>`).join('');
  $('tu-in').placeholder = L('Write or speak your answer…', 'اكتب أو قول إجابتك…'); $('tu-send').textContent = L('Send', 'إرسال'); $('tu-mic').textContent = micOn ? L('Stop', 'إيقاف') : L('Mic', 'مايك');
 }
 const sys = () => { const m = MODES.find(x => x.id === st.mode) || MODES[0];
  return `You are the learner's tutor inside a learning page.\nLearner: a software engineer with 2 years at a payments (FinTech) company, a native Egyptian Arabic speaker learning ${TNAME[H ? H.target : 'en']}.\nPage language: ${H && H.lang === 'ar' ? 'Arabic: reply in Egyptian Arabic, technical terms in English' : 'English: reply in clear American English'}.\nMode: ${m.p}\nRules: plain text, no markdown, under 150 words per reply; end with ONE question for the learner; push back when they are wrong; never invent facts beyond the page and general knowledge. If the learner wrote in ${TNAME[H ? H.target : 'en']} with mistakes, add a last line starting "Language corner:" with a corrected version. When pointing to a part of the page helps, end with a separate line "ACTION: goto <id>" using one of these ids: ${(C.ids ? C.ids() : []).join(', ') || 'none'}.\n\nPAGE CONTENT:\n"""${(C.context ? C.context() : document.body.innerText).slice(0, 6000)}"""`; };
 function line(el, text) { el.textContent = ''; text.split('\n').forEach(t => { const d = document.createElement('div'); d.textContent = t; d.dir = 'auto'; el.appendChild(d); }); }
 function bubble(role, text, actions) {
  if (role === 'user') { const u = document.createElement('div'); u.className = 'u'; u.dir = 'auto'; u.textContent = text; log.appendChild(u); return; }
  const a = document.createElement('div'); a.className = 'a'; log.appendChild(a); const shown = text.replace(/^ACTION:.*$/gm, '').trim(); line(a, shown);
  const r = document.createElement('div'); r.className = 'r';
  const act = (text.match(/^ACTION:\s*goto\s+([\w-]+)/m) || [])[1];
  if (act && document.getElementById(act)) { const b = document.createElement('button'); b.className = 'go'; b.textContent = L('Show me', 'وريني'); b.onclick = () => { const el = document.getElementById(act); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('tu-hl'); setTimeout(() => el.classList.remove('tu-hl'), 2500); if (innerWidth < 900) close(); }; r.appendChild(b); }
  if (TTS && shown) { const lat = shown.split('\n').filter(x => x.trim() && !/[\u0600-\u06FF]/.test(x)).join('\n'), ar = shown.split('\n').filter(x => /[\u0600-\u06FF]/.test(x)).join('\n'); if (lat) { const b = document.createElement('button'); b.textContent = '▶ ' + L('Listen', 'استمع'); b.onclick = () => H.say(lat, 1, 'en'); r.appendChild(b); } if (ar) { const b = document.createElement('button'); b.textContent = '▶ العربية'; b.onclick = () => H.say(ar, 1, 'ar'); r.appendChild(b); } }
  log.appendChild(r); return a;
 }
 function redraw() { log.innerHTML = ''; st.msgs.forEach(m => { if (!m.hidden) bubble(m.role, m.content); }); log.scrollTop = log.scrollHeight; }
 async function turn() {
  if (!SAMPLE) { const a = bubble('assistant', ''); line(a, L('The tutor needs Claude (inside the Claude app) or your API key in Settings.', 'المدرّس محتاج Claude (جوه التطبيق) أو الـ API key بتاعك في الإعدادات.')); return; }
  busy = true; const a = bubble('assistant', L('Thinking…', 'بيفكر…'));
  const hist = st.msgs.slice(-20); const msgs = [{ role: 'user', content: sys() + '\n\n(Conversation follows.)' }, { role: 'assistant', content: L('Ready.', 'جاهز.') }, ...hist.map(m => ({ role: m.role, content: m.content }))];
  if (msgs.at(-1).role !== 'user') msgs.push({ role: 'user', content: 'Begin.' });
  try {
   const r = await SAMPLE(msgs, { modelTier: 'default', cache: false, onText: ({ text }) => line(a, text.replace(/^ACTION:.*$/gm, '')) });
   a.parentNode.removeChild(a.nextSibling); a.remove(); st.msgs.push({ role: 'assistant', content: r.text }); bubble('assistant', r.text); save();
  } catch (e) { line(a, e && e.code === 'rate_limited' ? L('Too many requests. Wait a minute.', 'طلبات كتير. استنى دقيقة.') : e && e.code === 'no_key' ? L('Add your API key in Settings to use the tutor outside Claude.', 'ضيف الـ API key في الإعدادات علشان تستخدم المدرّس برّه Claude.') : L('Something went wrong. Try again.', 'حصلت مشكلة. جرّب تاني.')); }
  busy = false; log.scrollTop = log.scrollHeight;
 }
 function startMode(id) { st.mode = id; st.msgs = [{ role: 'user', content: 'Start.', hidden: true }]; save(); labels(); redraw(); turn(); if (id === 'interview' || C.timer) { t0 = Date.now(); clearInterval(timer); timer = setInterval(() => { const s2 = Math.floor((Date.now() - t0) / 1000); $('tu-tm').textContent = `${Math.floor(s2 / 60)}:${String(s2 % 60).padStart(2, '0')}`; }, 1000); } else { clearInterval(timer); $('tu-tm').textContent = ''; } }
 function open() { labels(); p.classList.add('show'); H && H.closePops(); if (!st.msgs.length) startMode(st.mode); else redraw(); }
 function close() { p.classList.remove('show'); }
 window.TUTOR_OPEN = (mode) => { open(); if (mode && mode !== st.mode) startMode(mode); };
 const btn = $('b-tutor'); if (btn) btn.addEventListener('click', () => p.classList.contains('show') ? close() : open());
 $('tu-x').onclick = close; $('tu-new').onclick = () => startMode(st.mode);
 $('tu-m').addEventListener('click', e => { const b = e.target.closest('button'); if (b) startMode(b.dataset.m); });
 $('tu-f').addEventListener('submit', e => { e.preventDefault(); const v = $('tu-in').value.trim(); if (!v || busy) return; if (micOn && DIC) DIC.stop().catch(() => {}); $('tu-in').value = ''; st.msgs.push({ role: 'user', content: v }); bubble('user', v); save(); turn(); });
 $('tu-in').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('tu-f').requestSubmit(); } });
 $('tu-mic').onclick = () => { if (!DIC) return; if (micOn) { DIC.stop().catch(() => {}); return; } window.__dlang = LOC[H ? H.target : 'en']; DIC.start().catch(() => {}); };
 addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
 document.addEventListener('langchange', () => { labels(); });
 labels();
})();
