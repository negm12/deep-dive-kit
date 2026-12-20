// ---------- language ----------
var LANG = (function () {
 try { var s = localStorage.getItem('hub-lang'); if (s === 'en' || s === 'ar') return s; } catch (e) {}
 return (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
})();
function U(k) { return UI[LANG][k]; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// ---------- shared drawing ----------
var V = { teal: 'var(--teal)', cl: 'var(--claret)', ink: 'var(--ink)', soft: 'var(--soft)', off: 'var(--off)', rule: 'var(--rule)', paper: 'var(--paper)' };
function cmos(t, a, b) {
 var cx = 180;
 var L = function (x, y1, y2, on) { return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" stroke="' + (on ? V.teal : V.off) + '" stroke-width="' + (on ? 4 : 2.5) + '"' + (on ? ' class="flow"' : '') + '/>'; };
 var box = function (x, y, p, name, on) {
  return '<rect x="' + (x - 58) + '" y="' + y + '" width="116" height="36" rx="8" fill="' + (on ? 'color-mix(in srgb,var(--teal) 22%,var(--paper))' : V.paper) + '" stroke="' + (on ? V.teal : V.off) + '" stroke-width="2"/>' +
   '<text x="' + x + '" y="' + (y + 15) + '" text-anchor="middle" font-size="12" font-weight="600" fill="' + V.ink + '">' + (p ? 'pMOS' : 'nMOS') + ' ' + name + '</text>' +
   '<text x="' + x + '" y="' + (y + 30) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + (on ? V.teal : V.soft) + '">' + (on ? 'ON' : 'OFF') + '</text>';
 };
 var net = function (kind, top, x1on, x2on, n1, n2, isP) {
  var r0 = top ? 20 : 165, r1 = top ? 165 : 310, o = '', cond;
  if (kind === 'one') { var m = top ? 75 : 220; o += L(cx, r0, m, x1on) + L(cx, m + 36, r1, x1on) + box(cx, m, isP, n1, x1on); cond = x1on; }
  else if (kind === 'par') { var m2 = top ? 75 : 220; [[110, x1on, n1], [250, x2on, n2]].forEach(function (q) { o += L(q[0], r0, m2, q[1]) + L(q[0], m2 + 36, r1, q[1]) + box(q[0], m2, isP, q[2], q[1]); }); cond = x1on || x2on; }
  else { var m1 = top ? 36 : 186, m3 = top ? 110 : 256, all = x1on && x2on; o += L(cx, r0, m1, all) + L(cx, m1 + 36, m3, all) + L(cx, m3 + 36, r1, all) + box(cx, m1, isP, n1, x1on) + box(cx, m3, isP, n2, x2on); cond = all; }
  return [o, cond];
 };
 var pa = a === 0, pb = b === 0, na = a === 1, nb = b === 1, r1, r2;
 if (t === 'NOT') { r1 = net('one', 1, pa, 0, 'A', '', 1); r2 = net('one', 0, na, 0, 'A', '', 0); }
 else if (t === 'NAND') { r1 = net('par', 1, pa, pb, 'A', 'B', 1); r2 = net('ser', 0, na, nb, 'A', 'B', 0); }
 else { r1 = net('ser', 1, pa, pb, 'A', 'B', 1); r2 = net('par', 0, na, nb, 'A', 'B', 0); }
 var up = r1[1], out = up ? 1 : 0, s = '';
 s += '<line x1="40" y1="20" x2="320" y2="20" stroke="' + V.ink + '" stroke-width="3"/><text x="40" y="14" font-size="12" font-weight="600" fill="' + V.soft + '">VDD = 1</text>';
 s += '<line x1="40" y1="310" x2="320" y2="310" stroke="' + V.ink + '" stroke-width="3"/><text x="40" y="326" font-size="12" font-weight="600" fill="' + V.soft + '">GND = 0</text>';
 s += r1[0] + r2[0];
 s += '<line x1="' + (t === 'NOT' ? cx : 110) + '" y1="165" x2="340" y2="165" stroke="' + (up ? V.teal : V.off) + '" stroke-width="3"/><circle cx="340" cy="165" r="6" fill="' + (out ? V.teal : V.off) + '"/>';
 s += '<text x="334" y="155" text-anchor="end" font-size="13" font-weight="800" fill="' + (out ? V.teal : V.ink) + '">OUT = ' + out + '</text>';
 return { svg: '<svg viewBox="0 0 360 330" role="img" aria-label="' + t + ' gate transistor view, output ' + out + '">' + s + '</svg>', out: out, up: up };
}
function Y(v) { return 270 - v / 3.3 * 240; }
function volt(v, sent) {
 var read = v >= 2 ? '1' : v <= 0.8 ? '0' : 'undefined';
 return '<svg viewBox="0 0 600 290" role="img" aria-label="Voltage ' + v + ' volts reads as ' + read + '">' +
  '<rect x="40" y="' + Y(3.3) + '" width="80" height="' + (Y(2) - Y(3.3)) + '" fill="color-mix(in srgb,var(--teal) 25%,transparent)"/>' +
  '<rect x="40" y="' + Y(2) + '" width="80" height="' + (Y(0.8) - Y(2)) + '" fill="color-mix(in srgb,var(--claret) 14%,transparent)"/>' +
  '<rect x="40" y="' + Y(0.8) + '" width="80" height="' + (270 - Y(0.8)) + '" fill="color-mix(in srgb,var(--teal) 25%,transparent)"/>' +
  '<text x="136" y="' + ((Y(3.3) + Y(2)) / 2 + 5) + '" font-size="15" font-weight="800" fill="' + V.teal + '">HIGH, reads as 1</text><text x="136" y="' + ((Y(3.3) + Y(2)) / 2 + 24) + '" font-size="13" fill="' + V.soft + '">2.0 V to 3.3 V</text>' +
  '<text x="136" y="' + ((Y(2) + Y(0.8)) / 2 + 5) + '" font-size="15" font-weight="800" fill="' + V.cl + '">Forbidden zone</text><text x="136" y="' + ((Y(2) + Y(0.8)) / 2 + 24) + '" font-size="13" fill="' + V.soft + '">noise margin, 0.8 V to 2.0 V</text>' +
  '<text x="136" y="' + ((Y(0.8) + 270) / 2 + 5) + '" font-size="15" font-weight="800" fill="' + V.teal + '">LOW, reads as 0</text><text x="136" y="' + ((Y(0.8) + 270) / 2 + 24) + '" font-size="13" fill="' + V.soft + '">0 V to 0.8 V</text>' +
  '<line x1="40" y1="' + Y(v) + '" x2="560" y2="' + Y(v) + '" stroke="' + V.ink + '" stroke-dasharray="4 5"/>' +
  '<circle cx="80" cy="' + Y(v) + '" r="10" fill="' + (read === 'undefined' ? V.cl : V.ink) + '"/>' +
  '<text x="560" y="' + (Y(v) - 8) + '" text-anchor="end" font-size="15" font-weight="800" fill="' + V.ink + '">' + v + ' V → ' + read + '</text>' +
  (sent ? '<text x="560" y="' + (Y(v) + 20) + '" text-anchor="end" font-size="13" fill="' + V.soft + '">' + sent + '</text>' : '') + '</svg>';
}
function sw(p, g) {
 var on = p ? g === 0 : g === 1, c = on ? V.teal : V.off, fl = on ? ' class="flow"' : '';
 return '<svg viewBox="0 0 600 230" role="img" aria-label="' + (p ? 'pMOS' : 'nMOS') + ' transistor with gate ' + g + ' is ' + (on ? 'on' : 'off') + '">' +
  '<text x="300" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="' + V.ink + '">' + (p ? 'pMOS' : 'nMOS') + ' transistor · gate = ' + g + '</text>' +
  '<rect x="215" y="66" width="170" height="16" rx="4" fill="' + (g ? V.cl : V.off) + '"/><text x="300" y="58" text-anchor="middle" font-size="13" font-weight="600" fill="' + V.soft + '">gate (' + (g ? 'high voltage' : 'low voltage') + ')</text>' +
  '<line x1="80" y1="130" x2="215" y2="130" stroke="' + c + '" stroke-width="5"' + fl + '/><line x1="385" y1="130" x2="520" y2="130" stroke="' + c + '" stroke-width="5"' + fl + '/>' +
  '<rect x="215" y="112" width="170" height="36" rx="6" fill="' + (on ? 'color-mix(in srgb,var(--teal) 30%,transparent)' : 'none') + '" stroke="' + c + '" stroke-width="2" ' + (on ? '' : 'stroke-dasharray="6 6"') + '/>' +
  '<text x="300" y="135" text-anchor="middle" font-size="14" font-weight="800" fill="' + (on ? V.teal : V.soft) + '">' + (on ? 'channel open: ON' : 'no channel: OFF') + '</text>' +
  '<circle cx="80" cy="130" r="9" fill="' + V.ink + '"/><text x="80" y="165" text-anchor="middle" font-size="13" fill="' + V.soft + '">source</text>' +
  '<circle cx="520" cy="130" r="9" fill="' + V.ink + '"/><text x="520" y="165" text-anchor="middle" font-size="13" fill="' + V.soft + '">drain</text>' +
  '<text x="300" y="205" text-anchor="middle" font-size="15" font-weight="600" fill="' + (on ? V.teal : V.soft) + '">' + (on ? 'current flows source → drain' : 'current blocked') + '</text></svg>';
}
var FIGS = { volt: volt, sw: sw, cmos: function (t, a, b) { return cmos(t, a, b).svg; } };

// ---------- page text, deep content, cheat sheet ----------
{
 const $ = id => document.getElementById(id);
 function applyText() {
  document.documentElement.lang = LANG; document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(el => { const v = U(el.dataset.t); if (typeof v === 'string') el.textContent = v; });
  $('lang-t').textContent = U('lang');
  $('ptoc').innerHTML = CONTENT.map(x => `<a href="#sec-${x.id}">${esc(x[LANG].h)}</a>`).join('') + `<a href="#lab">${esc(U('labH'))}</a><a href="#english">${esc(U('engH'))}</a>`;
  $('vsec').innerHTML = CONTENT.map((x, i) => `<a href="#sec-${x.id}" data-i="${i}">▶ ${esc(x[LANG].h)}</a>`).join('');
  document.querySelectorAll('#tk-menu button').forEach(b => b.textContent = U('tk')[b.dataset.a]);
  $('tk-in').placeholder = U('typeHere'); $('tk-send').textContent = U('send'); $('tk-x').setAttribute('aria-label', U('close'));
  // deep content
  let toc = '', h = '';
  CONTENT.forEach((s, i) => {
   const c = s[LANG];
   toc += `<a href="#sec-${s.id}">${esc(c.h)}</a>`;
   h += `<section class="dsec" id="sec-${s.id}" data-sec="${esc(c.h)}"><div class="dh"><h2 data-nid="n${i}h">${esc(c.h)}</h2><button class="ear secl" data-i="${i}" aria-label="${esc(U('sec'))}"${window.NO_TTS ? ' hidden' : ''}>${esc(U('listen'))}</button></div>`;
   c.b.forEach((b, j) => {
    if (b.p) h += `<p data-nid="n${i}b${j}">${esc(b.p)}</p>`;
    else if (b.ul) h += '<ul>' + b.ul.map((li, k) => `<li data-nid="n${i}b${j}l${k}">${esc(li)}</li>`).join('') + '</ul>';
    else if (b.code) h += `<pre class="snip">${esc(b.code)}</pre>`;
    else if (b.table) h += `<div class="scroll"><table class="ct"><thead><tr>${b.table.head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => '<tr>' + r.map(x => `<td>${esc(x)}</td>`).join('') + '</tr>').join('')}</tbody></table></div>`;
    else if (b.fig) h += `<div class="fig">${FIGS[b.fig[0]](...b.fig.slice(1))}</div>`;
   });
   h += '</section>';
  });
  $('toc').innerHTML = toc; $('deepc').innerHTML = h;
  $('cheatb').innerHTML = CHEAT.rows[LANG].map(r => `<tr><td>${esc(r[0])}</td><td class="o">${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('');
  $('cheatk').innerHTML = CHEAT.keys[LANG].map(r => `<div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></div>`).join('');
 }
 window.applyText = applyText;
 $('lang').onclick = () => { LANG = LANG === 'en' ? 'ar' : 'en'; try { localStorage.setItem('hub-lang', LANG); } catch (e) {} document.dispatchEvent(new Event('langchange')); };
 document.addEventListener('langchange', applyText);
 applyText();
}

// ---------- animated player ----------
{
 const $ = id => document.getElementById(id);
 const G = { AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b };
 function tt(g, ri) {
  const rows = [[0, 0], [0, 1], [1, 0], [1, 1]], ab = rows[ri];
  return `<div class="big">${g}: A = ${ab[0]}, B = ${ab[1]} → <span style="color:var(--teal)">${G[g](ab[0], ab[1])}</span></div><div class="scroll"><table class="tt"><thead><tr><th>A</th><th>B</th><th>${g}</th></tr></thead><tbody>${rows.map((r, i) => `<tr class="${i === ri ? 'on' : ''}"><td>${r[0]}</td><td>${r[1]}</td><td>${G[g](r[0], r[1])}</td></tr>`).join('')}</tbody></table></div>`;
 }
 const dm = (...rows) => `<div class="dm">${rows.map((r, i) => `<div class="${r[1] || ''}" style="animation-delay:${i * .2}s">${esc(r[0])}</div>`).join('')}</div>`;
 const H = [
  [() => volt(3.1, 'sender drives 3.1 V'), () => volt(2.6, 'after noise: −0.5 V'), () => volt(0.3, 'sender drives 0.3 V'), () => volt(0.7, 'after noise: +0.4 V'), () => volt(1.4, 'mid-switch, not read')],
  [() => sw(0, 0), () => sw(0, 1), () => sw(1, 1), () => sw(1, 0)],
  [() => cmos('NOT', 0, 0).svg, () => cmos('NOT', 1, 0).svg],
  [() => cmos('NAND', 1, 1).svg, () => cmos('NAND', 1, 0).svg, () => cmos('NAND', 0, 0).svg, () => '<div class="big">NOT A = A NAND A</div><div class="big">A AND B = NOT (A NAND B)</div><div class="note">AND = 6 transistors · NAND = 4</div>'],
  [() => tt('AND', 3), () => tt('OR', 1), () => tt('XOR', 2), () => tt('XOR', 3)],
  [() => dm(['NOT (A AND B)'], ['= (NOT A) OR (NOT B)', 'ok']), () => dm(['NOT (A OR B)'], ['= (NOT A) AND (NOT B)', 'ok']), () => dm(['NOT (1 AND 0) = NOT 0 = 1'], ['(NOT 1) OR (NOT 0) = 0 OR 1 = 1', 'ok'])],
  [() => dm(['reject if !(cardValid && amount <= limit)']), () => dm(['reject if !(cardValid && amount <= limit)'], ['= reject if !cardValid || amount > limit', 'ok']), () => dm(['= reject if !cardValid || amount > limit', 'ok'], ['✗ reject if !cardValid && amount > limit', 'bad'], ['valid card + over limit → approved by mistake', 'bad'])]
 ];
 const F = []; H.forEach((s, i) => s.forEach((h, j) => F.push({ h, sc: i, j })));
 let k = 0, on = false, tm = 0, sp = 1;
 const cap = st => CAPS[LANG][st.sc][st.j];
 function draw() {
  const st = F[k];
  $('scene').textContent = CAPS.titles[LANG][st.sc];
  $('count').textContent = U('scene')(st.sc + 1, H.length, st.j + 1, H[st.sc].length);
  $('cap').textContent = cap(st); $('stage').innerHTML = st.h();
  $('fill').style.width = ((k + 1) / F.length * 100) + '%';
  document.querySelectorAll('#chs button').forEach((b, i) => b.classList.toggle('on', i === st.sc));
  $('play').textContent = on ? U('pause') : (k >= F.length - 1 ? U('replay') : U('play'));
 }
 function chapters() { $('chs').innerHTML = CAPS.titles[LANG].map((t, i) => `<button data-i="${i}">${i + 1}. ${esc(t)}</button>`).join(''); }
 function sched() { clearTimeout(tm); if (!on) return; tm = setTimeout(() => { if (k < F.length - 1) { k++; draw(); sched(); } else { on = false; draw(); } }, (cap(F[k]).length * 55 + 1600) / sp); }
 function setPlay(v) { on = v; if (on && k >= F.length - 1) k = 0; draw(); sched(); }
 function go(i) { k = Math.max(0, Math.min(F.length - 1, i)); draw(); sched(); }
 $('chs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(F.findIndex(f => f.sc === +b.dataset.i)); });
 $('play').onclick = () => setPlay(!on); $('next').onclick = () => go(k + 1); $('prev').onclick = () => go(k - 1); $('restart').onclick = () => go(0);
 const sps = [1, 1.5, 0.75]; $('speed').onclick = () => { sp = sps[(sps.indexOf(sp) + 1) % 3]; $('speed').textContent = sp + '×'; sched(); };
 addEventListener('keydown', e => { if (e.target.closest('button,textarea,input,select,#tk-panel')) return; if (e.key === ' ') { e.preventDefault(); setPlay(!on); } else if (e.key === 'ArrowRight') go(k + (LANG === 'ar' ? -1 : 1)); else if (e.key === 'ArrowLeft') go(k + (LANG === 'ar' ? 1 : -1)); });
 document.addEventListener('langchange', () => { chapters(); draw(); });
 chapters(); draw();
}

// ---------- gate lab ----------
{
 const $ = id => document.getElementById(id);
 const T = { NOT: 2, NAND: 4, NOR: 4 }, FN = { NOT: 'not', NAND: 'nand', NOR: 'nor' };
 const NETS = {
  NOT: { name: 'notGate', n: 1, ins: { a: [30, 110] }, nodes: [{ id: 'out', t: 'NOT', in: ['a'], x: 300, y: 110 }], h: 220 },
  NAND: { name: 'nandGate', ins: { a: [30, 80], b: [30, 140] }, nodes: [{ id: 'out', t: 'NAND', in: ['a', 'b'], x: 300, y: 110 }], h: 220 },
  NOR: { name: 'norGate', ins: { a: [30, 80], b: [30, 140] }, nodes: [{ id: 'out', t: 'NOR', in: ['a', 'b'], x: 300, y: 110 }], h: 220 },
  AND: { name: 'andGate', ins: { a: [30, 80], b: [30, 140] }, nodes: [{ id: 'n', t: 'NAND', in: ['a', 'b'], x: 220, y: 110 }, { id: 'out', t: 'NOT', in: ['n'], x: 420, y: 110 }], h: 220 },
  OR: { name: 'orGate', ins: { a: [30, 80], b: [30, 140] }, nodes: [{ id: 'n', t: 'NOR', in: ['a', 'b'], x: 220, y: 110 }, { id: 'out', t: 'NOT', in: ['n'], x: 420, y: 110 }], h: 220 },
  XOR: { name: 'xorGate', ins: { a: [30, 70], b: [30, 200] }, nodes: [{ id: 'n1', t: 'NAND', in: ['a', 'b'], x: 190, y: 135 }, { id: 'n2', t: 'NAND', in: ['a', 'n1'], x: 340, y: 70 }, { id: 'n3', t: 'NAND', in: ['n1', 'b'], x: 340, y: 200 }, { id: 'out', t: 'NAND', in: ['n2', 'n3'], x: 490, y: 135 }], h: 270 },
  DM: { name: 'deMorgan', label: 'De Morgan check', ins: { a: [30, 60], b: [30, 240] }, nodes: [{ id: 'L', t: 'NAND', in: ['a', 'b'], x: 300, y: 60 }, { id: 'na', t: 'NOT', in: ['a'], x: 170, y: 170 }, { id: 'nb', t: 'NOT', in: ['b'], x: 170, y: 270 }, { id: 'r', t: 'NOR', in: ['na', 'nb'], x: 320, y: 220 }, { id: 'R', t: 'NOT', in: ['r'], x: 470, y: 220 }], h: 320, ret: 'L == R' }
 };
 const M = {
  call: (n, a) => LANG === 'ar' ? `استدعاء ${n}(${a})` : `Call ${n}(${a})`,
  eval: (s) => LANG === 'ar' ? `بنحسب ${s}…` : `Evaluating ${s}…`,
  up: (id, v) => LANG === 'ar' ? `${id} = ${v}: شبكة الـ pull-up بتوصّل، فالخرج متوصل بالـ VDD` : `${id} = ${v}: the pull-up network conducts, so the output is connected to VDD`,
  dn: (id, v) => LANG === 'ar' ? `${id} = ${v}: شبكة الـ pull-down بتوصّل، فالخرج متوصل بالأرضي` : `${id} = ${v}: the pull-down network conducts, so the output is connected to ground`,
  ret: (r, d) => LANG === 'ar' ? `النتيجة ${r}. الإشارة عدّت على ${d} تأخير بوابات` : `Returned ${r}. The signal passed through ${d} gate delay${d > 1 ? 's' : ''}`,
  dm: (l, r, a, b) => LANG === 'ar' ? `L = ${l} و R = ${r}: متساويين ✓. قانون De Morgan صحيح لـ A = ${a} و B = ${b}` : `L = ${l}, R = ${r}: equal ✓. De Morgan holds for A = ${a}, B = ${b}`
 };
 let op = 'XOR', A = 1, B = 0, fr = [], p = 0, on = false, tm = 0, sp = 1, active = false, cur = null;
 function code() { const N = NETS[op], sig = N.n === 1 ? 'boolean a' : 'boolean a, boolean b'; return [`boolean ${N.name}(${sig}) {`, ...N.nodes.map(n => `  boolean ${n.id} = ${FN[n.t]}(${n.in.join(', ')});`), `  return ${N.ret || 'out'};${N.ret ? '  // always true' : ''}`, '}']; }
 function build() {
  const N = NETS[op], vals = { a: A }, depth = { a: 0, b: 0 }; if (N.n !== 1) vals.b = B;
  let g = 0, t = 0, d = 0; const out = [];
  const f = (line, act, msg) => ({ line, vals: { ...vals }, act, msg, g, t, d });
  out.push(f(0, null, () => M.call(N.name, N.n === 1 ? A : A + ', ' + B)));
  N.nodes.forEach((n, i) => {
   const s = `${n.id} = ${FN[n.t]}(${n.in.map(x => x + '=' + vals[x]).join(', ')})`;
   out.push(f(i + 1, n.id, () => M.eval(s)));
   const x = vals[n.in[0]], y = n.in.length > 1 ? vals[n.in[1]] : 0, r = cmos(n.t, x, y);
   vals[n.id] = r.out; g++; t += T[n.t]; depth[n.id] = 1 + Math.max(...n.in.map(z => depth[z])); d = Math.max(d, depth[n.id]);
   const id = n.id, v = r.out, up = r.up;
   out.push(f(i + 1, n.id, () => up ? M.up(id, v) : M.dn(id, v)));
  });
  const L2 = vals.L, R2 = vals.R, res = vals.out, dd = d;
  out.push(f(N.nodes.length + 1, null, () => N.ret ? M.dm(L2, R2, A, B) : M.ret(res, dd)));
  return out;
 }
 function wirePath(N, src, dst, k, cnt) {
  const s = N.ins[src] ? [N.ins[src][0] + 14, N.ins[src][1]] : (n => [n.x + 45, n.y])(N.nodes.find(q => q.id === src));
  const ty = dst.y + (cnt === 1 ? 0 : (k === 0 ? -10 : 10)), tx = dst.x - 45, mx = (s[0] + tx) / 2;
  return `M${s[0]} ${s[1]}H${mx}V${ty}H${tx}`;
 }
 function render(f) {
  cur = f; const N = NETS[op]; let s = '';
  N.nodes.forEach(n => n.in.forEach((src, k) => { const v = f.vals[src], known = v !== undefined; s += `<path d="${wirePath(N, src, n, k, n.in.length)}" fill="none" stroke="${known ? (v ? V.teal : V.off) : V.rule}" stroke-width="${known && v ? 3.5 : 2.5}" ${known ? '' : 'stroke-dasharray="5 5"'}/>`; }));
  Object.entries(N.ins).forEach(([nm, [x, y]]) => { if (f.vals[nm] === undefined) return; const v = f.vals[nm]; s += `<rect x="${x - 14}" y="${y - 16}" width="28" height="32" rx="6" fill="${v ? V.teal : V.paper}" stroke="${v ? V.teal : V.off}" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="800" fill="${v ? '#fff' : V.ink}">${v}</text><text x="${x}" y="${y - 22}" text-anchor="middle" font-size="12" font-weight="600" fill="${V.soft}">${nm.toUpperCase()}</text>`; });
  N.nodes.forEach(n => {
   const v = f.vals[n.id], act = f.act === n.id;
   s += `<rect x="${n.x - 45}" y="${n.y - 24}" width="90" height="48" rx="10" fill="${act ? 'color-mix(in srgb,var(--claret) 14%,var(--paper))' : V.paper}" stroke="${act ? V.cl : V.ink}" stroke-width="${act ? 3 : 1.5}"/><text x="${n.x}" y="${n.y - 3}" text-anchor="middle" font-size="14" font-weight="800" fill="${V.ink}">${n.t}</text><text x="${n.x}" y="${n.y + 15}" text-anchor="middle" font-size="12" fill="${V.soft}">${n.id}${v !== undefined ? ' = ' + v : ''}</text>`;
   if (v !== undefined) s += `<line x1="${n.x + 45}" y1="${n.y}" x2="${n.x + 57}" y2="${n.y}" stroke="${v ? V.teal : V.off}" stroke-width="3"/>`;
  });
  $('net').innerHTML = `<svg viewBox="0 0 600 ${N.h}" role="img" aria-label="${op} gate network">${s}</svg>`;
  $('msg').textContent = typeof f.msg === 'function' ? f.msg() : f.msg;
  $('code').innerHTML = code().map((l, n) => `<div class="${n === f.line ? 'on' : ''}"><i>${n + 1}</i>${esc(l)}</div>`).join('');
  const an = N.nodes.find(n => n.id === f.act) || null;
  if (an) {
   const x = f.vals[an.in[0]], y = an.in.length > 1 ? f.vals[an.in[1]] : 0;
   $('tvh').textContent = `${U('tview')}: ${an.id} = ${an.t}(${an.in.join(', ')})`;
   $('tv').innerHTML = cmos(an.t, x, y).svg.replace(/(pMOS|nMOS) A</g, `$1 ${an.in[0]}<`).replace(/(pMOS|nMOS) B</g, `$1 ${an.in[1] || ''}<`);
  } else { $('tvh').textContent = U('tview'); $('tv').innerHTML = `<p class="mute">${esc(U('tviewIdle'))}</p>`; }
  $('vl').innerHTML = Object.entries(f.vals).map(([k2, v]) => `<span>${k2} = <b>${v}</b></span>`).join('');
  $('c-s').textContent = f.idle ? 0 : p + 1; $('c-g').textContent = f.g; $('c-t').textContent = f.t; $('c-d').textContent = f.d;
 }
 const idle = () => ({ line: -1, vals: NETS[op].n === 1 ? { a: A } : { a: A, b: B }, act: null, msg: () => U('ready'), g: 0, t: 0, d: 0, idle: 1 });
 function bits() { [['ba', A, 'A'], ['bb', B, 'B']].forEach(([id, v, n]) => { $(id).textContent = `${n} = ${v}`; $(id).classList.toggle('one', !!v); }); $('bb').style.display = NETS[op].n === 1 ? 'none' : ''; }
 function pzLabel() { $('pz').textContent = on ? U('pause') : U('resume'); }
 function stopT() { clearTimeout(tm); on = false; pzLabel(); }
 function tick() { clearTimeout(tm); if (!on) return; tm = setTimeout(() => { if (p < fr.length - 1) { p++; render(fr[p]); tick(); } else { on = false; active = false; pzLabel(); } }, 1100 / sp); }
 function start(play) { fr = build(); p = 0; active = true; render(fr[0]); on = play; pzLabel(); tick(); }
 function step() { if (!active) { start(false); return; } stopT(); if (p < fr.length - 1) { p++; render(fr[p]); } if (p >= fr.length - 1) active = false; }
 function save() { window.claude?.hot?.snapshot?.(() => ({ op, A, B })); }
 function setOp(o) { stopT(); active = false; op = o; document.querySelectorAll('#ops button').forEach(b => b.classList.toggle('on', b.dataset.o === o)); bits(); render(idle()); save(); }
 $('ops').innerHTML = Object.keys(NETS).map(k2 => `<button data-o="${k2}">${NETS[k2].label || k2}</button>`).join('');
 $('ops').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setOp(b.dataset.o); });
 $('ba').onclick = () => { A = 1 - A; bits(); stopT(); active = false; render(idle()); save(); };
 $('bb').onclick = () => { B = 1 - B; bits(); stopT(); active = false; render(idle()); save(); };
 $('run').onclick = () => start(true); $('stp').onclick = step;
 $('pz').onclick = () => { if (!active) return; if (on) stopT(); else { on = true; pzLabel(); tick(); } };
 $('fin').onclick = () => { if (!active) return; stopT(); p = fr.length - 1; render(fr[p]); active = false; };
 $('rnd').onclick = () => { A = Math.round(Math.random()); B = Math.round(Math.random()); bits(); start(true); };
 const sps = [1, 2, 0.5]; $('ssp').onclick = () => { sp = sps[(sps.indexOf(sp) + 1) % 3]; $('ssp').textContent = sp + '×'; tick(); };
 document.addEventListener('langchange', () => { if (cur) render(cur); pzLabel(); });
 const boot = d => { if (d && NETS[d.op]) { A = d.A | 0; B = d.B | 0; setOp(d.op); } else setOp('XOR'); };
 window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
}

// ---------- voice, narration and selection toolkit ----------
{
 const $ = id => document.getElementById(id);
 const AR = /[\u0600-\u06FF]/;
 const ctx = () => `Topic: Digital Logic & How Computers Actually Work, Part 1: Electricity to Logic (voltage levels and noise margins, transistors, CMOS, logic gates, timing, power, universal gates, Boolean algebra, De Morgan's laws, bitwise operators). Learner: a software engineer with 2 years at a payments (FinTech) company, a native Egyptian Arabic speaker improving American English. The page is currently shown in ${LANG === 'ar' ? 'Arabic' : 'English'}.`;
 const replyLang = () => LANG === 'ar' ? 'Reply in Egyptian Arabic, keeping technical terms in English.' : 'Reply in clear, simple American English.';
 let SAMPLE = null, TTS = null, DIC = null;
 const inClaude = FALLBACK.inClaude;
 const fromClaude = n => inClaude ? Promise.resolve(window.claude.use(n)).catch(() => null) : Promise.resolve(null);
 const use = n => fromClaude(n).then(c => c || (n === 'tts' ? FALLBACK.tts() : n === 'dictation' && !inClaude ? FALLBACK.dictation() : n === 'sample' && !inClaude ? FALLBACK.sample : null));
 let onPart = null, onFin = null, micOn = false, loopOn = false, mode = '', stopping = false, last = null, msgs = [], sel = '', sec = '', busy = false, narrState = 'idle', ttsState = 'idle';
 const menu = $('tk-menu'), panel = $('tk-panel'), body = $('tk-b');
 function clearMarks() { document.querySelectorAll('.wd span.on').forEach(x => x.classList.remove('on')); document.querySelectorAll('.reading').forEach(x => x.classList.remove('reading')); }
 use('sample').then(s => { SAMPLE = s; if (!s) ['translate', 'explain', 'example', 'discuss', 'quiz'].forEach(a => menu.querySelector(`[data-a="${a}"]`)?.remove()); });
 use('tts').then(t => {
  TTS = t;
  if (!t) { window.NO_TTS = true; ['listen', 'shadow'].forEach(a => menu.querySelector(`[data-a="${a}"]`)?.remove()); $('nplay').hidden = true; $('b-voice').hidden = true; document.querySelectorAll('.secl').forEach(b => b.hidden = true); return; }
  $('capl').hidden = false;
  t.onState(({ state }) => {
   ttsState = state;
   if (narrActive) { if (state === 'paused' || state === 'speaking') { narrState = state; narrUI(); } return; }
   if (state === 'idle') { clearMarks(); if (loopOn && mode === 'listen' && !stopping) setTimeout(() => loopOn && mode === 'listen' && playLast(), 400); }
  });
  t.onLine(({ id }) => {
   if (!id) return; clearMarks();
   if (id[0] === 'w') { const el = document.querySelector(`.wd span[data-w="${id}"]`); el && el.classList.add('on'); }

  });
 });
 use('dictation').then(d => {
  DIC = d; if (!d) return; $('tk-mic').hidden = false;
  d.onPartial(({ text }) => onPart && onPart(text)); d.onFinal(({ text }) => onFin && onFin(text));
  d.onState(({ state }) => { micOn = state === 'listening'; document.querySelectorAll('[data-mic]').forEach(b => b.textContent = micOn ? U('stop') : (b.dataset.mic === 'Record' ? U('record') : U('mic'))); });
 });
 const langOf = t => AR.test(t) ? 'ar' : 'en';
 // ----- narration -----
 function narrLines(only) {
  const lines = [];
  CONTENT.forEach((s, i) => {
   if (only !== undefined && only !== i) return;
   const c = s[LANG]; lines.push({ text: c.h, id: `n${i}h`, language: LANG });
   c.b.forEach((b, j) => { if (b.p) lines.push({ text: b.p, id: `n${i}b${j}`, language: LANG }); else if (b.ul) b.ul.forEach((li, k) => lines.push({ text: li, id: `n${i}b${j}l${k}`, language: LANG })); });
  });
  return lines.map(l => ({ ...l, text: l.text.slice(0, 2000) }));
 }
 let narrActive = false, narrTok = 0;
 function narrUI() {
  $('nplay-t').textContent = narrState === 'speaking' ? U('nPause') : narrState === 'paused' ? U('nResume') : U('nPlay');
  $('nplay-i').setAttribute('d', narrState === 'speaking' ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z');
 }
 function mark(id) {
  clearMarks(); const el = document.querySelector(`[data-nid="${id}"]`); if (!el) return;
  el.classList.add('reading');
  el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
 }
 async function narrate(only) {
  if (!TTS) { $('nst').textContent = U('noClaude'); return; }
  stopAll(); stopping = false;
  const my = ++narrTok; narrActive = true; narrState = 'speaking'; narrUI();
  for (const l of narrLines(only)) {
   if (my !== narrTok) return;
   mark(l.id);
   try { await TTS.speak(l.text, { rate: +$('nrate').value, language: l.language }); }
   catch (e) { if (my === narrTok) { narrActive = false; narrState = 'idle'; narrUI(); clearMarks(); } return; }
  }
  if (my === narrTok) { narrActive = false; narrState = 'idle'; narrUI(); clearMarks(); }
 }
 function narrStop() { narrTok++; narrActive = false; narrState = 'idle'; narrUI(); stopping = true; try { TTS && TTS.stop(); } catch (e) {} setTimeout(() => stopping = false, 300); clearMarks(); }
 $('nplay').onclick = () => {
  if (!TTS) { $('nst').textContent = U('noClaude'); return; }
  if (narrState === 'speaking') { TTS.pause(); narrState = 'paused'; narrUI(); }
  else if (narrState === 'paused') { TTS.resume(); narrState = 'speaking'; narrUI(); }
  else narrate();
 };
 $('nstop').onclick = narrStop;
 $('nrate').onchange = () => { try { TTS && TTS.setRate(+$('nrate').value); } catch (e) {} };
 document.addEventListener('click', e => { const b = e.target.closest('.secl'); if (b) narrate(+b.dataset.i); const v = e.target.closest('#vsec a'); if (v) { e.preventDefault(); window.closePops && closePops(); narrate(+v.dataset.i); } });
 $('capl').onclick = () => { const t = $('cap').textContent; if (t) say(t, 1); };
 // ----- selection -----
 let selT = 0;
 document.addEventListener('selectionchange', () => { clearTimeout(selT); selT = setTimeout(checkSel, 280); });
 function checkSel() {
  const s = getSelection(), txt = (s && s.toString() || '').trim();
  if (!txt || txt.length < 2 || !s.rangeCount) { if (Date.now() - tapAt > 900) menu.classList.remove('show'); return; }
  const n = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement);
  if (!n || n.closest('#tk-panel,#tk-menu,textarea,input')) return;
  sel = txt.slice(0, 1500);
  const host = n.closest('[data-sec]'); sec = host ? (host.innerText || host.textContent || '').replace(/\s+/g, ' ').slice(0, 1500) : '';
  showMenu(s.getRangeAt(0).getBoundingClientRect());
 }
 function showMenu(r) {
  menu.classList.add('show');
  const mw = menu.offsetWidth, mh = menu.offsetHeight;
  if (innerWidth < 600) { menu.style.left = '12px'; menu.style.right = 'auto'; menu.style.top = 'auto'; menu.style.bottom = '12px'; }
  else { let top = r.bottom + 10; if (top + mh > innerHeight - 8) top = Math.max(8, r.top - mh - 10); menu.style.bottom = 'auto'; menu.style.top = top + 'px'; menu.style.left = Math.max(8, Math.min(innerWidth - mw - 8, r.left)) + 'px'; }
 }
 // tap to learn: tap any sentence to open the tools for it
 let tapAt = 0;
 let tapOn = (() => { try { return localStorage.getItem('logic-tap') !== 'off'; } catch (e) { return true; } })();
 function tapUI() { const b = $('b-tap'); b.classList.toggle('on', tapOn); b.setAttribute('aria-pressed', String(tapOn)); }
 $('b-tap').onclick = () => { tapOn = !tapOn; try { localStorage.setItem('logic-tap', tapOn ? 'on' : 'off'); } catch (e) {} tapUI(); window.toast && toast(tapOn ? U('tapOn') : U('tapOff')); };
 const SENT = /[.!?؟]/;
 function sentenceAt(x, y, el) {
  let node = null, off = 0;
  if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (r) { node = r.startContainer; off = r.startOffset; } }
  else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (p) { node = p.offsetNode; off = p.offset; } }
  const whole = (el.innerText || el.textContent || '').trim();
  if (!node || node.nodeType !== 3 || !el.contains(node)) return whole;
  const t = node.textContent; let a = off, b = off;
  while (a > 0 && !SENT.test(t[a - 1])) a--;
  while (b < t.length && !SENT.test(t[b])) b++;
  const out = t.slice(a, Math.min(t.length, b + 1)).trim();
  return out.length > 3 ? out : whole;
 }
 document.addEventListener('click', e => {
  if (!tapOn || panel.classList.contains('show')) return;
  if (e.target.closest('button,a,input,textarea,select,label,.fbar,.pop,#tk-panel,#tk-menu,#set-panel,pre,svg,.ctl,.ops,.ins,.rc,.brow,.tabs')) return;
  const s = getSelection(); if (s && s.toString().trim()) return;
  const el = e.target.closest('p,li,h1,h2,h3,.cap,.msg,td,.dm div,.big,.wc .ex,.card .t');
  if (!el) { menu.classList.remove('show'); return; }
  const txt = sentenceAt(e.clientX, e.clientY, el); if (!txt || txt.length < 2) return;
  sel = txt.slice(0, 1500);
  const host = el.closest('[data-sec]'); sec = host ? (host.innerText || host.textContent || '').replace(/\s+/g, ' ').slice(0, 1500) : '';
  document.querySelectorAll('.flash').forEach(x => x.classList.remove('flash')); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1200);
  tapAt = Date.now(); showMenu(el.getBoundingClientRect());
 });
 window.openTool = (a, text, context) => { sel = text; sec = context || ''; open(a); };
 tapUI();
 menu.addEventListener('pointerdown', e => e.preventDefault());
 menu.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; menu.classList.remove('show'); open(b.dataset.a); });
 // ----- panel -----
 function open(a) {
  stopAll(); mode = a; msgs = []; $('tk-title').textContent = U('tk')[a]; $('tk-q').textContent = sel; body.innerHTML = '';
  $('tk-f').classList.toggle('show', a === 'discuss' || a === 'quiz'); $('tk-in').value = '';
  panel.classList.add('show'); $('tk-x').focus();
  const base = `${ctx()}\n\nSection context:\n"""${sec}"""\n\nSelected text:\n"""${sel}"""\n\n`;
  if (a === 'translate') one(`${ctx()}\n\nSelected text:\n"""${sel}"""\n\n` + (AR.test(sel)
   ? 'The selected text is Arabic. Translate it into English. Plain text, no markdown, exactly these labeled lines:\nEnglish: <accurate translation>\nSimpler English: <same meaning, simpler words>\nMore formal: <a formal version>\nMore natural (American): <how an American engineer would say it>\nKey term: <one technical term> = <short English meaning>'
   : 'Translate it. Plain text, no markdown, exactly these labeled lines:\nArabic (Egyptian): <a natural Egyptian Arabic translation; keep technical terms in English>\nSimpler English: <same meaning, simpler words>\nMore formal: <a formal version>\nMore natural (American): <how an American engineer would say it>\nKey term: <one technical term from the text> = <short Arabic meaning>'));
  else if (a === 'explain') one(base + `Explain the selected text in plain, simple words in under 130 words, then give one tiny concrete example. ${replyLang()} Plain text, no markdown.`);
  else if (a === 'example') one(base + `Give ONE concrete example of this idea: a short Java snippet or a payments/FinTech scenario, under 150 words, then one sentence on why it matters. ${replyLang()} Plain text, no markdown headings.`);
  else if (a === 'discuss') { msgs = [{ role: 'user', content: base + `You are the learner's tutor in a short discussion of the selected text. ${replyLang()} Rules for every reply: plain text, no markdown, under 140 words. Answer or explain, then ask ONE follow-up question that checks understanding. Whenever the learner writes in English and makes mistakes, end with a line starting "English corner:" giving a corrected, more natural American version (leave it out when there is nothing to fix). Begin now: explain the key idea of the selection in 2-3 sentences and ask your first question.` }]; chat(); }
  else if (a === 'quiz') { msgs = [{ role: 'user', content: base + `Quiz the learner on the selected text. ${replyLang()} Ask ONE question now (multiple choice with options A-D, or a short-answer question). Do not reveal the answer. Plain text, no markdown. When the learner answers: say whether it is right, explain why in under 90 words, add a line starting "English corner:" if their English needs fixing, then ask one slightly harder question.` }]; chat(); }
  else if (a === 'listen') listenUI();
  else if (a === 'shadow') shadowUI();
 }
 function close() { stopAll(); panel.classList.remove('show'); mode = ''; }
 $('tk-x').onclick = close;
 addEventListener('keydown', e => { if (e.key === 'Escape') { if (panel.classList.contains('show')) close(); menu.classList.remove('show'); } });
 document.addEventListener('pointerdown', e => { if (panel.classList.contains('show') && !e.target.closest('#tk-panel,#tk-menu')) close(); else if (menu.classList.contains('show') && !e.target.closest('#tk-menu')) setTimeout(() => { const s2 = getSelection(); if (!s2 || !s2.toString().trim()) menu.classList.remove('show'); }, 250); });
 function stopAll() { loopOn = false; stopping = true; narrTok++; narrActive = false; try { if (TTS && ttsState !== 'idle') TTS.stop(); } catch (e) {} narrState = 'idle'; if ($('nplay')) narrUI(); setTimeout(() => stopping = false, 300); if (micOn && DIC) DIC.stop().catch(() => {}); }
 // ----- answers -----
 function ansEl() { const w = document.createElement('div'), a = document.createElement('div'); a.className = 'ans'; w.appendChild(a); body.appendChild(w); return { w, a }; }
 function fillAns(a, text) { a.textContent = ''; text.split('\n').forEach(l => { const d = document.createElement('div'); d.textContent = l; d.dir = 'auto'; if (AR.test(l)) d.className = 'ar'; a.appendChild(d); }); }
 function addEar(w, text) {
  if (!TTS) return;
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const en = lines.filter(l => !AR.test(l)).join('\n'), ar = lines.filter(l => AR.test(l)).join('\n');
  const r = document.createElement('div'); r.className = 'row';
  if (en) r.append(btn('▶ English', () => say(en, 1)), btn(U('listenSlow'), () => say(en, 0.75)));
  if (ar) r.append(btn('▶ العربية', () => say(ar, 1, 'ar')));
  w.appendChild(r);
 }
 function errMsg(e) { const c = e && e.code; return c === 'rate_limited' ? U('rate') : c === 'not_granted' ? U('denied') : c === 'no_key' ? U('noKey') : c === 'bad_key' ? U('badKey') : c === 'network' ? U('netErr') : U('oops'); }
 async function ask(input, a) {
  if (!SAMPLE) { fillAns(a, U('noClaude')); return null; }
  busy = true; a.textContent = U('thinking');
  try { const r = await SAMPLE(input, { modelTier: 'default', cache: false, onText: ({ text }) => fillAns(a, text) }); fillAns(a, r.text); return r.text; }
  catch (e) { a.textContent = ''; const d = document.createElement('div'); d.className = 'err'; d.textContent = errMsg(e); a.appendChild(d); return null; }
  finally { busy = false; }
 }
 async function one(prompt) { const { w, a } = ansEl(); const t = await ask(prompt, a); if (t) addEar(w, t); }
 async function chat() { const { w, a } = ansEl(); const t = await ask(msgs, a); if (t) { msgs.push({ role: 'assistant', content: t }); addEar(w, t); } else if (msgs.length > 1 && msgs.at(-1).role === 'user') msgs.pop(); body.scrollTop = body.scrollHeight; }
 $('tk-f').addEventListener('submit', e => { e.preventDefault(); const v = $('tk-in').value.trim(); if (!v || busy) return; if (micOn && DIC) DIC.stop().catch(() => {}); const m = document.createElement('div'); m.className = 'me'; m.textContent = v; m.dir = 'auto'; body.appendChild(m); $('tk-in').value = ''; msgs.push({ role: 'user', content: v }); chat(); });
 $('tk-in').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('tk-f').requestSubmit(); } });
 $('tk-mic').onclick = () => { if (!DIC) return; if (micOn) { DIC.stop().catch(() => {}); return; } const base = $('tk-in').value; let acc = base ? base + ' ' : ''; onPart = t => { $('tk-in').value = acc + t; }; onFin = t => { acc += t + ' '; $('tk-in').value = acc; }; window.__dlang = LANG === 'ar' ? 'ar-EG' : 'en-US'; DIC.start().catch(e => { if (e && e.code === 'not_granted') $('tk-mic').hidden = true; }); };
 // ----- listen -----
 const words = t => t.split(/\s+/).filter(Boolean);
 function wordRow(t) { const box = document.createElement('div'); box.className = 'wd'; box.dir = 'auto'; words(t).forEach((w, i) => { const s = document.createElement('span'); s.textContent = w; s.dataset.w = 'w' + i; box.appendChild(s); box.append(' '); }); return box; }
 function say(text, rate, lang) { if (!TTS) return; stopping = false; last = { text, rate, byWord: false }; TTS.speak(text.slice(0, 2000), { rate, language: lang || langOf(text) }).catch(() => {}); }
 function sayWords(text, rate) { if (!TTS) return; stopping = false; last = { text, rate, byWord: true }; const lg = langOf(text); TTS.speak(words(text).slice(0, 300).map((w, i) => ({ text: w, id: 'w' + i, language: lg })), { rate }).catch(() => {}); }
 function playLast() { if (!last) return; if (last.byWord) sayWords(last.text, last.rate); else { document.querySelectorAll('.wd span').forEach(x => x.classList.add('on')); say(last.text, last.rate); } }
 function btn(label, fn) { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.onclick = fn; return b; }
 function listenUI() {
  body.appendChild(wordRow(sel));
  const r = document.createElement('div'); r.className = 'row';
  const all = () => document.querySelectorAll('.wd span').forEach(x => x.classList.add('on'));
  const rep = btn(U('repeatOff'), () => { loopOn = !loopOn; rep.textContent = loopOn ? U('repeatOn') : U('repeatOff'); rep.classList.toggle('on', loopOn); });
  r.append(btn(U('play'), () => { all(); say(sel, 1); }), btn(U('slow'), () => { all(); say(sel, 0.7); }), btn(U('wbw'), () => sayWords(sel, 0.8)), rep,
   btn(U('stop'), () => { loopOn = false; rep.textContent = U('repeatOff'); rep.classList.remove('on'); stopping = true; TTS && TTS.stop(); setTimeout(() => stopping = false, 300); }));
  body.appendChild(r);
  const n = document.createElement('p'); n.className = 'mute'; n.textContent = U('slowTip'); body.appendChild(n);
  all(); say(sel, 1);
 }
 // ----- shadow -----
 const norm = t => t.toLowerCase().replace(/[^\p{L}\p{N}'\s]/gu, ' ').split(/\s+/).filter(Boolean);
 function lcs(a, b) { const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)); for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]); const hit = new Array(m).fill(false); let i = 0, j = 0; while (i < m && j < n) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; } return hit; }
 function shadowUI() {
  const target = sel.slice(0, 400);
  const p1 = document.createElement('p'); p1.className = 'mute'; p1.textContent = U('shadowHow'); body.appendChild(p1);
  const wr = wordRow(target); body.appendChild(wr);
  const r = document.createElement('div'); r.className = 'row';
  const heard = document.createElement('div'); heard.className = 'heard';
  const res = document.createElement('div'); let got = '';
  const rec = btn(U('record'), () => {
   if (!DIC) { heard.textContent = U('noMic'); return; }
   if (micOn) { DIC.stop().then(grade).catch(grade); return; }
   got = ''; heard.textContent = U('listening'); res.textContent = '';
   onPart = t => { heard.textContent = U('heard') + got + t; }; onFin = t => { got += t + ' '; heard.textContent = U('heard') + got; };
   window.__dlang = langOf(target) === 'ar' ? 'ar-EG' : 'en-US';
   DIC.start().catch(e => { heard.textContent = e && e.code === 'not_granted' ? U('micDenied') : U('oops'); });
  });
  rec.dataset.mic = 'Record';
  r.append(btn(U('listen'), () => { wr.querySelectorAll('span').forEach(x => x.classList.add('on')); say(target, 1); }), btn(U('listenSlow'), () => sayWords(target, 0.75)), rec);
  body.append(r, heard, res);
  async function grade() {
   const tw = words(target), tn = tw.map(w => norm(w).join('')), hn = norm(got), hit = lcs(tn, hn), spans = wr.querySelectorAll('span');
   let ok = 0; const miss = [];
   spans.forEach((s, i) => { s.classList.remove('on', 'ok', 'miss'); if (!tn[i]) return; if (hit[i]) { s.classList.add('ok'); ok++; } else { s.classList.add('miss'); miss.push(tw[i]); } });
   const total = tn.filter(Boolean).length, score = Math.round(ok / Math.max(1, total) * 100);
   res.textContent = ''; const sc = document.createElement('div'); sc.className = 'score'; sc.textContent = score + U('matched'); res.appendChild(sc);
   if (!got.trim()) { const m = document.createElement('p'); m.className = 'mute'; m.textContent = U('nothingHeard'); res.appendChild(m); return; }
   const { w, a } = ansEl(); res.appendChild(w);
   const t = await ask(`The learner (native Egyptian Arabic speaker) read this sentence aloud.\nTarget: "${target}"\nSpeech recognition heard: "${got.trim()}"\nWords missed or misheard: ${miss.join(', ') || 'none'}\n\nIn under 80 words, plain text: if words were missed, give ONE specific pronunciation tip for them (for English: flap T, linking, word stress, schwa, th sound). If nothing was missed, praise briefly and give one tip to sound more natural. ${replyLang()}`, a);
   if (t) addEar(w, t);
  }
 }
 document.addEventListener('langchange', () => { narrUI(); });
 narrUI();
}

// ---------- export and settings ----------
{
 const $ = id => document.getElementById(id);
 const inClaude = FALLBACK.inClaude;
 let DL = null;
 if (inClaude) Promise.resolve(window.claude.use('downloads')).catch(() => null).then(d => { DL = d; });
 const inline = (js) => '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>';
 async function buildHTML() {
  let html = null;
  try { const r = await fetch('index.html', { cache: 'no-store' }); if (r.ok) { const t = await r.text(); if (t.includes('src="app.js"')) html = t; } } catch (e) {}
  if (html) {
   for (const f of ['fallback.js', 'content.js', 'app.js']) {
    const tag = `<script src="${f}"></script>`;
    if (!html.includes(tag)) continue;
    const js = await (await fetch(f, { cache: 'no-store' })).text();
    html = html.split(tag).join(inline(js));
   }
   return html;
  }
  // Already a single file (opened outside Claude): save a clean copy of it.
  const doc = document.documentElement.cloneNode(true);
  doc.querySelectorAll('#stage,#chs,#toc,#deepc,#net,#code,#tv,#vl,#cheatb,#cheatk,#tk-b,#ptoc,#vsec,#sw,#epane').forEach(e => e.innerHTML = '');
  doc.querySelectorAll('.show').forEach(e => e.classList.remove('show'));
  doc.removeAttribute('data-theme');
  return '<!DOCTYPE html>\n' + doc.outerHTML;
 }
 $('dl').onclick = async () => {
  const st = { set textContent(v) { $('dlst').textContent = v; if (v && window.toast) toast(v); } }; st.textContent = U('dlWorking');
  try {
   const html = await buildHTML(), name = 'Digital-logic-lesson.html';
   if (inClaude) {
    if (!DL) { st.textContent = U('dlNo'); return; }
    await DL.save({ filename: name, data: html }); st.textContent = U('dlDone');
   } else {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); st.textContent = U('dlDone');
   }
  } catch (e) { st.textContent = e && e.code === 'declined' ? '' : U('dlNo'); }
 };
 // settings
 const sp = $('set-panel');
 function fillSet() {
  $('set-mode').textContent = inClaude ? U('setIn') : U('setOut');
  $('set-key-box').hidden = inClaude;
  $('apikey').value = FALLBACK.LS.get('logic-apikey'); $('model').value = FALLBACK.LS.get('logic-model') || 'claude-sonnet-5-5';
  const v = 'speechSynthesis' in window, m = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  $('set-cap').textContent = inClaude ? U('capIn') : `${U('capVoice')}: ${v ? '✓' : '✗'} · ${U('capMic')}: ${m ? '✓' : '✗ (Chrome / Edge)'} · ${U('capAI')}: ${FALLBACK.LS.get('logic-apikey') ? '✓' : U('capNeedKey')}`;
 }
 $('set').onclick = () => { window.closePops && closePops(); fillSet(); sp.classList.add('show'); $('set-x').focus(); };
 $('set-x').onclick = () => sp.classList.remove('show');
 $('set-save').onclick = () => { FALLBACK.LS.set('logic-apikey', $('apikey').value.trim()); FALLBACK.LS.set('logic-model', $('model').value.trim()); fillSet(); $('set-st').textContent = U('saved'); };
 $('set-clear').onclick = () => { FALLBACK.LS.set('logic-apikey', ''); $('apikey').value = ''; fillSet(); $('set-st').textContent = U('cleared'); };
 addEventListener('keydown', e => { if (e.key === 'Escape') sp.classList.remove('show'); });
 document.addEventListener('langchange', () => { if (sp.classList.contains('show')) fillSet(); });
}

// ---------- features bar: popovers, style, progress ----------
{
 const $ = id => document.getElementById(id);
 const LS = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
 const PALS = { modern: ['#f4f6fb', '#2563eb', '#e11d48'], rose: ['#ffe3dc', '#0d7680', '#990f3d'], ocean: ['#e3eef7', '#1f5fa8', '#c2410c'], forest: ['#e6efe4', '#2f6b3a', '#9a3412'], sand: ['#f4ecdf', '#8a5a00', '#7c2d92'], mono: ['#ffffff', '#e4002b', '#111111'] };
 let pal = LS.get('hub-pal', 'modern'), mode = LS.get('hub-mode', 'auto'), scale = +LS.get('hub-scale', '1');
 if (!PALS[pal]) pal = 'modern';
 function applyStyle() {
  const r = document.documentElement; r.dataset.pal = pal; if (mode === 'auto') r.removeAttribute('data-mode'); else r.dataset.mode = mode; r.style.setProperty('--scale', scale);
  document.querySelectorAll('#sw button').forEach(b => b.classList.toggle('on', b.dataset.p === pal));
  document.querySelectorAll('#mode button').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
  document.querySelectorAll('#size button').forEach(b => b.classList.toggle('on', +b.dataset.s === scale));
 }
 function labels() {
  document.querySelectorAll('#mode button').forEach(b => b.textContent = U(b.dataset.m));
  $('sw').innerHTML = Object.entries(PALS).map(([k, c]) => `<button data-p="${k}" aria-label="${esc(U('pal')[k])}"><i>${c.map(x => `<b style="background:${x}"></b>`).join('')}</i>${esc(U('pal')[k])}</button>`).join('');
  applyStyle();
 }
 $('sw').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pal = b.dataset.p; LS.set('hub-pal', pal); applyStyle(); } });
 $('mode').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { mode = b.dataset.m; LS.set('hub-mode', mode); applyStyle(); } });
 $('size').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { scale = +b.dataset.s; LS.set('hub-scale', String(scale)); applyStyle(); } });
 const pops = { 'b-toc': 'p-toc', 'b-style': 'p-style', 'b-voice': 'p-voice' };
 window.closePops = except => Object.entries(pops).forEach(([b, p]) => { if (p !== except) { $(p).classList.remove('show'); $(b).setAttribute('aria-expanded', 'false'); } });
 Object.entries(pops).forEach(([b, p]) => $(b).onclick = () => { const open = !$(p).classList.contains('show'); closePops(p); $(p).classList.toggle('show', open); $(b).setAttribute('aria-expanded', String(open)); });
 document.addEventListener('pointerdown', e => { if (!e.target.closest('.pop,.fbar')) closePops(); });
 addEventListener('keydown', e => { if (e.key === 'Escape') closePops(); });
 $('ptoc').addEventListener('click', e => { if (e.target.closest('a')) closePops(); });
 $('b-eng').onclick = () => { closePops(); $('english').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
 let tt = 0; window.toast = msg => { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 3200); };
 addEventListener('scroll', () => { const h = document.documentElement; $('prog').style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });
 document.addEventListener('langchange', labels);
 labels();
}

// ---------- English lab ----------
{
 const $ = id => document.getElementById(id);
 const LS = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
 let tab = LS.get('logic-etab', 'words'), boxes = {};
 try { boxes = JSON.parse(LS.get('logic-boxes', '{}')) || {}; } catch (e) { boxes = {}; }
 let TTS = null, SAMPLE = null, DIC = null;
 const inClaude = FALLBACK.inClaude;
 const use = n => (inClaude ? Promise.resolve(window.claude.use(n)).catch(() => null) : Promise.resolve(null)).then(c => c || (n === 'tts' ? FALLBACK.tts() : n === 'dictation' && !inClaude ? FALLBACK.dictation() : n === 'sample' && !inClaude ? FALLBACK.sample : null));
 let onP = null, onF = null, micOn = false, cur = null, card = -1, revealed = false;
 use('tts').then(t => { TTS = t; });
 use('sample').then(x => { SAMPLE = x; });
 use('dictation').then(d => {
  DIC = d; if (!d) return;
  d.onPartial(({ text }) => onP && onP(text)); d.onFinal(({ text }) => onF && onF(text));
  d.onState(({ state }) => { micOn = state === 'listening'; const b = $('e-mic'); if (b) b.textContent = micOn ? U('stop') : U('mic'); });
  if (tab === 'speak') render();
 });
 const say = (t, rate) => { if (!TTS) { toast(U('noClaude')); return; } TTS.speak(t, { rate: rate || 1, language: 'en' }).catch(() => {}); };
 const btn = (label, fn, cls) => `<button type="button" class="${cls || ''}" data-fn="${fn}">${esc(label)}</button>`;
 const norm = t => t.toLowerCase().replace(/[^a-z0-9'\s-]/g, ' ').split(/\s+/).filter(Boolean);
 function lcsHit(a, b) { const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)); for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]); const hit = new Array(m).fill(false); let i = 0, j = 0; while (i < m && j < n) { if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; } return hit; }
 const SENTS = (() => { const out = []; CONTENT.forEach(s => s.en.b.forEach(b => { if (b.p) b.p.split(/(?<=[.!?])\s+/).forEach(x => { const w = x.trim().split(/\s+/).length; if (w >= 6 && w <= 18 && !/[=<>{}]/.test(x)) out.push(x.trim()); }); })); return out; })();
 const due = () => ENG.words.map((w, i) => i).filter(i => (boxes[ENG.words[i].t] || 0) < 5).sort((a, b) => (boxes[ENG.words[a].t] || 0) - (boxes[ENG.words[b].t] || 0));
 function cardHTML() {
  const w = ENG.words[card];
  return `<div class="card"><div class="t">${esc(w.t)}</div><div class="ipa">${esc(w.ipa)}</div>${revealed ? `<div class="tip">${esc(w.tip)}</div><div dir="rtl">${esc(w.ar)}</div><div class="ex">${esc(w.ex)}</div>` : ''}<div class="brow">${btn('▶', 'w-play:' + card)}${revealed ? btn(U('again'), 'c-again') + btn(U('gotIt'), 'c-got', 'pri') : btn(U('reveal'), 'c-reveal', 'pri')}</div><div class="lv">${esc(U('box'))}: ${boxes[w.t] || 0}/5</div></div><div class="brow" style="margin-top:12px">${btn(U('backList'), 'c-back')}</div>`;
 }
 function wordsHTML() {
  if (card >= 0) return cardHTML();
  return `<p>${esc(U('wHelp'))}</p><div class="brow" style="margin-bottom:12px">${btn(U('practice'), 'practice', 'pri')}</div><div class="wl">` + ENG.words.map((w, i) => `<div class="wc"><div class="t">${esc(w.t)}</div><div class="ipa">${esc(w.ipa)}</div><div class="tip">${esc(w.tip)}</div><div dir="rtl">${esc(w.ar)}</div><div class="ex">${esc(w.ex)}</div><div class="lv">${esc(U('box'))}: ${boxes[w.t] || 0}/5</div><div class="brow">${btn('▶', 'w-play:' + i)}${btn(U('slow'), 'w-slow:' + i)}${btn(U('tk').shadow, 'w-shadow:' + i)}</div></div>`).join('') + '</div>';
 }
 function dictHTML() {
  if (!cur) cur = SENTS[Math.floor(Math.random() * SENTS.length)];
  return `<p>${esc(U('dHelp'))}</p><div class="brow">${btn('▶ ' + U('playS'), 'd-play', 'pri')}${btn(U('slow'), 'd-slow')}${btn(U('next'), 'd-next')}</div><p></p><textarea id="d-in" dir="ltr" placeholder="${esc(U('typeHeard'))}"></textarea><div class="brow">${btn(U('check'), 'd-check', 'pri')}</div><div id="d-out"></div>`;
 }
 function speakHTML() {
  return `<p>${esc(U('sHelp'))}</p><label class="fl"><span>${esc(U('pickSec'))}</span><select id="s-sec">${CONTENT.map((s, i) => `<option value="${i}">${esc(s.en.h)}</option>`).join('')}</select></label><textarea id="s-in" dir="ltr" placeholder="${esc(U('yourAns'))}"></textarea><div class="brow">${DIC ? `<button type="button" id="e-mic" data-fn="s-mic">${esc(U('mic'))}</button>` : ''}${btn(U('feedback'), 's-go', 'pri')}</div><div id="s-out"></div>`;
 }
 function phrHTML() {
  return `<p>${esc(U('pHelp'))}</p><div class="wl">` + ENG.phrases.map((p, i) => `<div class="wc"><div class="ex" style="font-style:normal;font-weight:600">${esc(p.en)}</div><div dir="rtl">${esc(p.ar)}</div><div class="brow">${btn('▶', 'p-play:' + i)}${btn(U('slow'), 'p-slow:' + i)}${btn(U('tk').shadow, 'p-shadow:' + i)}</div></div>`).join('') + '</div>';
 }
 function render() {
  document.querySelectorAll('#etabs button').forEach(b => b.classList.toggle('on', b.dataset.e === tab));
  $('epane').innerHTML = tab === 'words' ? wordsHTML() : tab === 'dict' ? dictHTML() : tab === 'speak' ? speakHTML() : phrHTML();
 }
 $('etabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tab = b.dataset.e; LS.set('logic-etab', tab); card = -1; render(); });
 function lines(el, text) { el.textContent = ''; text.split('\n').forEach(l => { const d = document.createElement('div'); d.textContent = l; d.dir = 'auto'; el.appendChild(d); }); }
 const Q3 = '"' + '"' + '"';
 $('epane').addEventListener('click', async e => {
  const b = e.target.closest('[data-fn]'); if (!b) return;
  const parts = b.dataset.fn.split(':'), fn = parts[0], i = +parts[1];
  if (fn === 'w-play') say(ENG.words[i].t + '. ' + ENG.words[i].ex);
  else if (fn === 'w-slow') say(ENG.words[i].t + '. ' + ENG.words[i].ex, 0.7);
  else if (fn === 'w-shadow') window.openTool && openTool('shadow', ENG.words[i].ex, 'English lab word: ' + ENG.words[i].t);
  else if (fn === 'practice') { const d = due(); card = d.length ? d[0] : -1; revealed = false; if (card < 0) toast(U('allDone')); render(); }
  else if (fn === 'c-reveal') { revealed = true; render(); say(ENG.words[card].t); }
  else if (fn === 'c-got' || fn === 'c-again') {
   const t = ENG.words[card].t; boxes[t] = fn === 'c-got' ? Math.min(5, (boxes[t] || 0) + 1) : 0; LS.set('logic-boxes', JSON.stringify(boxes));
   const d = due().filter(x => x !== card); card = d.length ? d[Math.floor(Math.random() * Math.min(3, d.length))] : -1; revealed = false; if (card < 0) toast(U('allDone')); render();
  }
  else if (fn === 'c-back') { card = -1; render(); }
  else if (fn === 'd-play') say(cur);
  else if (fn === 'd-slow') say(cur, 0.7);
  else if (fn === 'd-next') { cur = null; render(); }
  else if (fn === 'd-check') {
   const tw = cur.split(/\s+/), tn = tw.map(w => norm(w).join('')), got = norm($('d-in').value), hit = lcsHit(tn, got);
   const ok = hit.filter(Boolean).length, score = Math.round(ok / Math.max(1, tn.length) * 100);
   $('d-out').innerHTML = `<p class="score">${esc(U('score'))}: ${score}%</p><p class="diff">${tw.map((w, k) => `<span class="${hit[k] ? 'ok' : 'miss'}">${esc(w)}</span>`).join(' ')}</p>`;
  }
  else if (fn === 's-mic') {
   if (!DIC) return; if (micOn) { DIC.stop().catch(() => {}); return; }
   const ta = $('s-in'); let acc = ta.value ? ta.value + ' ' : '';
   onP = t => { ta.value = acc + t; }; onF = t => { acc += t + ' '; ta.value = acc; };
   window.__dlang = 'en-US'; DIC.start().catch(() => {});
  }
  else if (fn === 's-go') {
   const txt = $('s-in').value.trim(), out = $('s-out'); if (!txt) return;
   if (micOn && DIC) DIC.stop().catch(() => {});
   const s = CONTENT[+$('s-sec').value].en, ctxt = s.b.filter(x => x.p).map(x => x.p).join(' ').slice(0, 1600);
   out.innerHTML = '<div class="fb2"></div>'; const box = out.firstChild; box.textContent = U('thinking');
   if (!SAMPLE) { box.textContent = U('noClaude'); return; }
   const prompt = 'You are an American English coach for a software engineer (native Egyptian Arabic speaker, 2 years at a payments company). They explained this section in English, as if in a stand-up or interview.\n\nSection: ' + s.h + '\nSection content: ' + Q3 + ctxt + Q3 + '\n\nTheir explanation: ' + Q3 + txt + Q3 +
    '\n\nReply in plain text, no markdown, with exactly these labeled parts, one per line:\nScore: <fluency and clarity out of 10>\nCorrected version: <their explanation rewritten in natural American English, same meaning>\nFixes: <the 3 most important grammar or word-choice fixes, each as "wrong -> right (why)">\nBetter words: <3 stronger technical words or phrases they could use>\nTechnical check: <one sentence: is it technically correct, and what is missing>\nModel answer: <a 3-4 sentence model explanation, natural and spoken>';
   try {
    const r = await SAMPLE(prompt, { modelTier: 'default', cache: false, onText: ({ text }) => lines(box, text) });
    lines(box, r.text);
    const m = r.text.split('\n').find(l => /^Model answer:/i.test(l.trim()));
    if (m) { const row = document.createElement('div'); row.className = 'brow'; row.dataset.model = m.trim().replace(/^Model answer:\s*/i, ''); row.innerHTML = btn('▶ ' + U('model'), 's-model'); out.appendChild(row); }
   } catch (err) { box.textContent = err && err.code === 'no_key' ? U('noKey') : err && err.code === 'rate_limited' ? U('rate') : U('oops'); }
  }
  else if (fn === 's-model') say(b.parentElement.dataset.model);
  else if (fn === 'p-play') say(ENG.phrases[i].en);
  else if (fn === 'p-slow') say(ENG.phrases[i].en, 0.7);
  else if (fn === 'p-shadow') window.openTool && openTool('shadow', ENG.phrases[i].en, 'English lab phrase');
 });
 document.addEventListener('langchange', render);
 render();
}
