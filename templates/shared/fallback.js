// Fallbacks so every feature also works when this page runs outside Claude
// (for example the exported HTML file opened in Chrome, Edge or Safari).
// Inside Claude the built-in capabilities are used instead.
window.FALLBACK = (function () {
 const LS = { get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} } };

 // ----- speech: the browser's own voices -----
 function tts() {
  if (!('speechSynthesis' in window)) return null;
  const synth = window.speechSynthesis, stateCbs = [], lineCbs = [];
  let rate = 1, gen = 0, state = 'idle';
  const emit = (s, reason) => { state = s; stateCbs.forEach(f => { try { f({ state: s, reason }); } catch (e) {} }); };
  const LOCS = { en: 'en-US', ar: 'ar-EG', de: 'de-DE', tr: 'tr-TR', fr: 'fr-FR' };
  const voiceFor = lang => {
   const vs = synth.getVoices(), loc = LOCS[lang] || 'en-US';
   return vs.find(v => v.lang.replace('_', '-').toLowerCase() === loc.toLowerCase()) || vs.find(v => v.lang.toLowerCase().startsWith(lang)) || null;
  };
  function speak(input, opts) {
   opts = opts || {}; if (opts.rate) rate = opts.rate;
   const lines = Array.isArray(input) ? input : [{ text: String(input), language: opts.language }];
   synth.cancel(); const my = ++gen;
   return new Promise(resolve => {
    let i = 0;
    const next = () => {
     if (my !== gen) return resolve();
     if (i >= lines.length) { emit('idle', 'completed'); return resolve(); }
     const ln = lines[i++], lang = (ln.language || opts.language || 'en').slice(0, 2);
     const u = new SpeechSynthesisUtterance(ln.text);
     u.lang = LOCS[lang] || 'en-US'; const v = voiceFor(lang); if (v) u.voice = v; u.rate = rate;
     u.onstart = () => { if (my !== gen) return; lineCbs.forEach(f => { try { f({ line: i - 1, id: ln.id }); } catch (e) {} }); };
     u.onend = () => next(); u.onerror = () => next();
     synth.speak(u);
    };
    emit('speaking'); setTimeout(next, 60);
   });
  }
  return {
   speak,
   stop() { gen++; synth.cancel(); emit('idle', 'viewer_stopped'); },
   pause() { synth.pause(); emit('paused'); },
   resume() { synth.resume(); emit('speaking'); },
   setRate(r) { rate = r; },
   onState(f) { stateCbs.push(f); },
   onLine(f) { lineCbs.push(f); }
  };
 }

 // ----- dictation: the browser's speech recognition (Chrome and Edge) -----
 function dictation() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const P = [], F = [], S = [];
  let rec = null, endWait = null;
  const emit = (s, reason) => S.forEach(f => { try { f({ state: s, reason }); } catch (e) {} });
  return {
   start() {
    return new Promise((resolve, reject) => {
     try { rec = new SR(); } catch (e) { return reject({ code: 'unavailable' }); }
     rec.lang = window.__dlang || 'en-US'; rec.continuous = true; rec.interimResults = true;
     rec.onstart = () => { emit('listening'); resolve(); };
     rec.onresult = ev => {
      let partial = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
       const r = ev.results[i];
       if (r.isFinal) F.forEach(f => f({ text: r[0].transcript.trim() })); else partial += r[0].transcript;
      }
      if (partial) P.forEach(f => f({ text: partial.trim() }));
     };
     rec.onerror = ev => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') reject({ code: 'not_granted' }); };
     rec.onend = () => { emit('idle', 'stopped'); if (endWait) { endWait(); endWait = null; } };
     try { rec.start(); } catch (e) { reject({ code: 'busy' }); }
    });
   },
   stop() { return new Promise(r => { if (!rec) return r(); endWait = r; try { rec.stop(); } catch (e) { r(); } setTimeout(r, 1500); }); },
   onPartial(f) { P.push(f); }, onFinal(f) { F.push(f); }, onState(f) { S.push(f); }
  };
 }

 // ----- Claude answers: the learner's own API key, kept only in this browser -----
 async function sample(input, opts) {
  opts = opts || {};
  const key = LS.get('logic-apikey');
  if (!key) throw { code: 'no_key' };
  const model = LS.get('logic-model') || 'claude-sonnet-5-5';
  const messages = typeof input === 'string' ? [{ role: 'user', content: input }] : input;
  let res;
  try {
   res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model, max_tokens: 1200, messages })
   });
  } catch (e) { throw { code: 'network' }; }
  if (res.status === 429) throw { code: 'rate_limited' };
  if (res.status === 401 || res.status === 403) throw { code: 'bad_key' };
  if (!res.ok) throw { code: 'api_error', message: String(res.status) };
  const j = await res.json();
  const text = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
  if (opts.onText) opts.onText({ text, delta: text });
  return { text, truncated: j.stop_reason === 'max_tokens' };
 }

 return { tts, dictation, sample, LS, inClaude: !!(window.claude && window.claude.use) };
})();
