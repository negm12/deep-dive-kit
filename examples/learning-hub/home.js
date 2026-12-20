// Main page of the learning hub: roadmap, dashboard, spaced review, prerequisites, next steps.
{
 const $ = id => document.getElementById(id), H = HUB, L = H.L, esc = H.esc;
 const SECS = [
  { n: 0, en: 'Digital logic and how computers work', ar: 'المنطق الرقمي وإزاي الكمبيوتر بيشتغل', lv: 0, h: 12, pre: [], sub: ['Electricity to Logic', 'Arithmetic & Circuits', 'Data Representation', 'Memory Circuits & Clock'], ms: ['Build a 4-bit adder from NAND gates in a simulator', 'ابني adder بـ 4 bit من بوابات NAND في simulator'], page: { 0: 'topics/digital-logic-1/index.html' }, st: { 0: 'archived', 1: 'progress' } },
  { n: 1, en: 'Computer architecture and low-level performance', ar: 'معمارية الكمبيوتر والأداء من تحت', lv: 0, h: 16, pre: [0], sub: ['CPU Execution Pipeline', 'Memory Hierarchy & Caching', 'Cache Mechanics', 'ISA & Assembly Basics', 'NUMA & Multi-Core'], ms: ['Measure false sharing with two threads and fix it with padding', 'قيس الـ false sharing بـ two threads وصلّحه بالـ padding'] },
  { n: 2, en: 'Compilers, linkers and runtime internals', ar: 'الـ compilers والـ linkers والـ runtime', lv: 0, h: 14, pre: [1], sub: ['Compilation Pipeline', 'Linking & Loading', 'Runtime & Memory Management', 'Garbage Collection Internals', 'Execution Models'], ms: ['Read JIT and GC logs of a Java service under load', 'اقرا logs الـ JIT والـ GC لـ Java service تحت ضغط'] },
  { n: 3, en: 'Data structures and algorithms', ar: 'هياكل البيانات والخوارزميات', lv: 1, h: 30, pre: [1], sub: ['Linear & Low-Level Structures', 'Hashing & Probabilistic Structures', 'Trees & Storage Structures', 'Graphs & Optimization', 'Algorithmic Paradigms', 'Concurrent Data Structures'], ms: ['Implement a Bloom filter and measure its false-positive rate', 'اعمل Bloom filter وقيس نسبة الـ false positives'] },
  { n: 4, en: 'Operating systems and concurrency', ar: 'نظم التشغيل والـ concurrency', lv: 1, h: 24, pre: [1, 2], sub: ['CPU & Processes', 'Virtual Memory Internals', 'Filesystems & Disk I/O', 'Concurrency & Synchronization', 'Hardware Memory Model & Lock-Free', 'Async & I/O Multiplexing', 'Linux Primitives & Debugging'], ms: ['Find a lock contention problem with perf and strace', 'لاقي مشكلة lock contention بـ perf و strace'] },
  { n: 5, en: 'Networking and high-throughput APIs', ar: 'الشبكات والـ APIs عالية الأداء', lv: 1, h: 20, pre: [4], sub: ['Physical to Data Link', 'Network Layer', 'Transport Layer', 'Session & Security (TLS)', 'Application Protocols', 'Edge & Traffic Engineering', 'API Engineering'], ms: ['Capture a TLS 1.3 handshake with tcpdump and explain each packet', 'سجّل TLS 1.3 handshake بـ tcpdump واشرح كل packet'] },
  { n: 6, en: 'Database internals', ar: 'قواعد البيانات من جوه', lv: 1, h: 28, pre: [3, 4], sub: ['Storage Engines', 'Indexing Mastery', 'Query Parser & Optimizer', 'Transactions & Concurrency Control', 'Distributed Databases', 'Partitioning & Sharding', 'Caching & Search Engines'], ms: ['Reproduce write skew in PostgreSQL and fix it with SERIALIZABLE', 'اعمل write skew في PostgreSQL وصلّحه بـ SERIALIZABLE'] },
  { n: 7, en: 'Software design and DDD', ar: 'تصميم البرمجيات و DDD', lv: 2, h: 18, pre: [3], sub: ['Code Quality & Modularity', 'Design Patterns', 'Domain-Driven Design', 'Architectural Styles', 'Software Evolution'], ms: ['Split a payments monolith module into bounded contexts with an ADR', 'قسّم module في payments monolith لـ bounded contexts مع ADR'] },
  { n: 8, en: 'Distributed systems and FinTech reliability', ar: 'الأنظمة الموزعة وموثوقية الـ FinTech', lv: 2, h: 32, pre: [5, 6, 7], sub: ['Theoretical Foundations', 'Consensus & Coordination', 'Messaging & Event Streaming', 'Delivery & Ordering', 'Resilience & Fault Tolerance', 'FinTech Core Engineering'], ms: ['Build an idempotent refund API with a transactional outbox', 'ابني refund API idempotent بـ transactional outbox'] },
  { n: 9, en: 'Observability, testing, SRE and releases', ar: 'المراقبة والاختبار و SRE والـ releases', lv: 3, h: 16, pre: [8], sub: ['Observability Deep Dive', 'SRE Principles', 'Testing Mastery', 'Release & Migrations'], ms: ['Define SLOs and burn-rate alerts for a payment API', 'حدد SLOs و burn-rate alerts لـ payment API'] },
  { n: 10, en: 'Security, cryptography and compliance', ar: 'الأمان والتشفير والـ compliance', lv: 3, h: 18, pre: [5], sub: ['Identity & Authorization', 'Applied Cryptography', 'Threat Modeling & Vulnerabilities', 'FinTech Compliance & Privacy'], ms: ['Threat-model a checkout flow with STRIDE', 'اعمل threat model لـ checkout flow بـ STRIDE'] },
  { n: 11, en: 'Cloud, containers, Kubernetes and IaC', ar: 'الـ Cloud والـ containers و Kubernetes و IaC', lv: 3, h: 16, pre: [4, 5], sub: ['Container Internals', 'Kubernetes Architecture', 'Cloud & IaC'], ms: ['Deploy a service with probes, HPA and a PDB, then break a node', 'انشر service بـ probes و HPA و PDB وبعدين اكسر node'] },
  { n: 12, en: 'Applied AI and LLM engineering', ar: 'الذكاء الاصطناعي وهندسة الـ LLMs', lv: 3, h: 18, pre: [3], sub: ['ML & Transformer Fundamentals', 'AI-Assisted Engineering', 'Production LLM Systems', 'RAG & Agentic Pipelines', 'Evaluation, Safety & Observability'], ms: ['Build a RAG answerer over your team docs with an eval set', 'ابني RAG على docs الفريق بتاعك مع eval set'] }
 ];
 const LV = [['Foundations', 'الأساسيات'], ['Core', 'الجوهر'], ['Advanced', 'متقدم'], ['Production and expert', 'الإنتاج والخبرة']];
 const PRE = [
  ['Programming in one language (Java, Go or similar)', 'برمجة بلغة واحدة (Java أو Go أو شبهها)', 'ok', 'Covered by your 2 years of work', 'متغطية بالسنتين شغل بتوعك'],
  ['Basic SQL and REST APIs', 'SQL أساسي و REST APIs', 'ok', 'Covered by your payments work', 'متغطية بشغل الـ payments'],
  ['Binary numbers and basic math', 'الأرقام الثنائية والرياضيات الأساسية', 'mid', '1-hour primer, then Section 0', 'ساعة مراجعة، وبعدين القسم 0'],
  ['Command line and Linux basics', 'الـ command line وأساسيات Linux', 'mid', '2-hour primer before Section 4', 'ساعتين مراجعة قبل القسم 4'],
  ['Reading technical English', 'قراية الإنجليزي التقني', 'mid', 'The Language corner and Language lab on every page', 'ركن اللغة ومعمل اللغة في كل صفحة']
 ];
 const NEXT = [
  ['System design interviews', 'إنترفيوهات الـ system design', 'start roadmap: System Design Interviews', 'Turns Sections 5-8 into interview answers', 'بيحوّل الأقسام 5-8 لإجابات إنترفيو'],
  ['Payments systems in depth', 'أنظمة الدفع بالتفصيل', 'start roadmap: Payment Systems Engineering', 'Card networks, settlement, risk, PCI-DSS', 'شبكات الكروت والـ settlement والـ risk و PCI-DSS'],
  ['Staff engineer skills', 'مهارات الـ Staff engineer', 'start roadmap: Staff Engineer Path', 'Technical strategy, design reviews, mentoring', 'الاستراتيجية التقنية والـ design reviews والـ mentoring']
 ];
 const CARDS = [
  ['Why do computers use only two voltage levels?', 'A wide noise margin between HIGH and LOW lets signals survive noise; gates also regenerate clean levels.'],
  ['What turns an nMOS transistor on?', 'A gate voltage above its threshold voltage (gate = 1).'],
  ['How many transistors does a CMOS NAND gate use?', '4: two pMOS in parallel, two nMOS in series.'],
  ['Why is AND more expensive than NAND in CMOS?', 'CMOS gates invert naturally, so AND needs a NAND plus an inverter: 6 transistors and an extra delay.'],
  ['State both De Morgan laws.', 'NOT(A AND B) = NOT A OR NOT B; NOT(A OR B) = NOT A AND NOT B.'],
  ['What sets the maximum clock speed?', 'The critical path: the longest chain of gate delays between storage elements.'],
  ['Dynamic power formula?', 'P ≈ α · C · V² · f. Voltage is squared, so lowering V saves the most.'],
  ['Why does WHERE x NOT IN (1, NULL) return no rows?', 'x <> NULL is UNKNOWN, and NOT IN chains those with AND, so no row is TRUE.']
 ];
 const STREAK = 6, HOURS = 9.5, WEEK = [45, 60, 0, 30, 75, 40, 20]; // sample data: minutes per day, Saturday to Friday
 const WEAK = [['De Morgan negation: 2 wrong answers this week', 'عكس De Morgan: إجابتين غلط الأسبوع ده', 'refresh topic: De Morgan\'s laws'], ['Noise margins: not reviewed for 9 days', 'الـ noise margins: متراجعتش من 9 أيام', 'review']];
 const MASTERY = { 0: [4, 1, 0, 0], 3: [3, 2, 0, 0, 2, 0], 6: [0, 2, 0, 1, 0, 0, 0] }; // sample data
 // ---- spaced review (stored in this browser) ----
 const DAY = 864e5, IV = [1, 3, 7, 16, 35];
 let srs = {}; try { srs = JSON.parse(H.LS.get('hub-srs', '{}')) || {}; } catch (e) {}
 const due = () => CARDS.map((c, i) => i).filter(i => !srs[i] || srs[i].due <= Date.now());
 let cur = -1, shown = false;
 function reviewUI() {
  const d = due();
  $('due').textContent = d.length;
  const box = $('rev');
  if (cur < 0) { box.innerHTML = `<p data-read>${esc(L(`${d.length} cards are due today.`, `عندك ${d.length} كروت للمراجعة النهارده.`))}</p><button class="btn pri" id="rv-go">${esc(L('Start review', 'ابدأ المراجعة'))}</button>`; return; }
  const c = CARDS[cur];
  box.innerHTML = `<div class="card"><p class="ltr" style="font-size:19px;font-weight:700" dir="ltr">${esc(c[0])}</p>${shown ? `<p class="ltr" dir="ltr">${esc(c[1])}</p><div class="row">${[['again', 'Again', 'تاني'], ['hard', 'Hard', 'صعبة'], ['good', 'Good', 'كويس'], ['easy', 'Easy', 'سهلة']].map(r => `<button class="btn${r[0] === 'good' ? ' pri' : ''}" data-r="${r[0]}">${esc(L(r[1], r[2]))}</button>`).join('')}</div>` : `<button class="btn pri" id="rv-show">${esc(L('Show answer', 'وريني الإجابة'))}</button>`}</div><p class="credit">${esc(L(`${d.length} left`, `فاضل ${d.length}`))}</p>`;
 }
 $('d-rev').addEventListener('click', () => setTimeout(() => { const d = due(); if (d.length) { cur = d[0]; shown = false; reviewUI(); } }, 300));
 $('rev').addEventListener('click', e => {
  if (e.target.closest('#rv-go')) { const d = due(); if (!d.length) { H.toast(L('Nothing due. Come back tomorrow.', 'مفيش حاجة مستحقة. ارجع بكرة.')); return; } cur = d[0]; shown = false; reviewUI(); }
  else if (e.target.closest('#rv-show')) { shown = true; reviewUI(); }
  const r = e.target.closest('[data-r]'); if (r) {
   const s = srs[cur] || { k: -1 }; const g = r.dataset.r;
   s.k = g === 'again' ? -1 : Math.min(IV.length - 1, s.k + (g === 'easy' ? 2 : g === 'good' ? 1 : 0));
   s.due = Date.now() + (s.k < 0 ? 10 * 60e3 : IV[Math.max(0, s.k)] * DAY); srs[cur] = s; H.LS.set('hub-srs', JSON.stringify(srs));
   const d = due().filter(i => i !== cur); cur = d.length ? d[0] : -1; shown = false; reviewUI(); if (cur < 0) H.toast(L('Review done. Great work!', 'خلصت المراجعة. شغل عظيم!'));
  }
 });
 // ---- render ----
 const tick = (() => { try { return JSON.parse(H.LS.get('hub-ticks', '{}')) || {}; } catch (e) { return {}; } })();
 function statusOf(s, i) { return (s.st && s.st[i]) || (tick[s.n + '.' + i] ? 'done' : 'todo'); }
 const ST = { archived: ['Page ready', 'الصفحة جاهزة', 'ok'], progress: ['In progress', 'شغال فيه', 'mid'], done: ['Done', 'خلص', 'ok'], todo: ['Not started', 'لسه', 'bad'] };
 function render() {
  const lang = H.lang;
  $('pre').innerHTML = PRE.map(p => `<tr><td data-read>${esc(L(p[0], p[1]))}</td><td><span class="chip ${p[2]}">${esc(p[2] === 'ok' ? L('Ready', 'جاهز') : L('Learn first', 'اتعلمه الأول'))}</span></td><td>${esc(L(p[3], p[4]))}</td></tr>`).join('');
  let h = '';
  LV.forEach((lv, li) => {
   h += `<h3 class="lvh" data-read>${esc(L(`Level ${li + 1}: ${lv[0]}`, `المستوى ${li + 1}: ${lv[1]}`))}</h3><div class="grid">`;
   SECS.filter(s => s.lv === li).forEach(s => {
    const done = s.sub.filter((_, i) => ['archived', 'done'].includes(statusOf(s, i))).length;
    h += `<details class="card sec" id="sec-${s.n}"><summary><b data-read>${s.n}. ${esc(L(s.en, s.ar))}</b><div class="row" style="margin-top:6px"><span class="chip">${s.h} ${esc(L('hours', 'ساعة'))}</span><span class="chip ${done ? 'ok' : 'mid'}">${done}/${s.sub.length}</span>${s.pre.length ? `<span class="chip">${esc(L('needs', 'محتاج'))} ${s.pre.join(', ')}</span>` : ''}</div></summary>
     <p class="credit" style="margin-top:10px">${esc(L('Milestone: ', 'المشروع العملي: '))}${esc(L(s.ms[0], s.ms[1]))}</p>
     <ul class="subs">${s.sub.map((t, i) => { const stt = statusOf(s, i), cmd = `start topic: ${s.n}. ${s.en.split(' and ')[0]} > ${t}`; return `<li><div class="row"><label class="tk"><input type="checkbox" data-t="${s.n}.${i}" ${['archived', 'done'].includes(stt) ? 'checked' : ''} ${stt === 'archived' ? 'disabled' : ''}> <span class="ltr">${esc(t)}</span></label><span class="chip ${ST[stt][2]}">${esc(L(ST[stt][0], ST[stt][1]))}</span></div><div class="row" style="margin-top:4px"><code class="cmd">${esc(cmd)}</code><button class="btn" data-copy="${esc(cmd)}">${esc(L('Copy', 'انسخ'))}</button>${s.page && s.page[i] ? `<a class="btn pri" href="${s.page[i]}">${esc(L('Open page', 'افتح الصفحة'))}</a>` : ''}</div></li>`; }).join('')}</ul></details>`;
   });
   h += '</div>';
  });
  $('road').innerHTML = h;
  $('nextg').innerHTML = NEXT.map(n => `<div class="card"><h3 data-read>${esc(L(n[0], n[1]))}</h3><p>${esc(L(n[3], n[4]))}</p><div class="row"><code class="cmd">${esc(n[2])}</code><button class="btn" data-copy="${esc(n[2])}">${esc(L('Copy', 'انسخ'))}</button></div></div>`).join('') + `<div class="card"><h3 data-read>${esc(L('Capstone project', 'مشروع التخرج'))}</h3><p>${esc(L('A small payment ledger service: idempotent API, double-entry journal, outbox to Kafka, SLOs and a threat model. It touches every section.', 'خدمة ledger صغيرة للدفع: API idempotent، و double-entry journal، و outbox لـ Kafka، و SLOs و threat model. بتلمس كل الأقسام.'))}</p></div>`;
  // dashboard
  const total = SECS.reduce((a, s) => a + s.sub.length, 0), isDone = (s, i) => ['archived', 'done'].includes(statusOf(s, i));
  const dn = SECS.reduce((a, s) => a + s.sub.filter((_, i) => isDone(s, i)).length, 0);
  $('k-streak').textContent = STREAK; $('k-week').textContent = WEEK.reduce((a, m) => a + m, 0) / 60 >= 10 ? Math.round(WEEK.reduce((a, m) => a + m, 0) / 60) : (WEEK.reduce((a, m) => a + m, 0) / 60).toFixed(1);
  $('k-pct').textContent = Math.round(dn / total * 100) + '%';
  $('d-next').textContent = L('Section 0 › Arithmetic & Circuits', 'القسم 0 › Arithmetic & Circuits');
  $('d-next-why').textContent = L('Part 1 is done. Part 2 builds adders and the ALU from the gates you learned.', 'الجزء 1 خلص. الجزء 2 بيبني الـ adders والـ ALU من البوابات اللي اتعلمتها.');
  $('d-copy').textContent = L('Copy the start command', 'انسخ أمر البداية'); $('d-copy').dataset.copy = 'start topic: 0. Digital logic > Arithmetic & Circuits';
  const DAYS = H.lang === 'ar' ? ['سبت', 'حد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة'] : ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'], mx = Math.max(...WEEK, 1);
  $('week').innerHTML = WEEK.map((m, i) => `<div title="${m} min"><i class="${m ? '' : 'z'}" style="height:${Math.max(4, m / mx * 80)}px"></i><span>${DAYS[i]}</span></div>`).join('');
  $('week-note').textContent = L(`${WEEK.filter(Boolean).length} study days, best day ${mx} minutes.`, `${WEEK.filter(Boolean).length} أيام مذاكرة، وأحسن يوم ${mx} دقيقة.`);
  $('levels').innerHTML = LV.map((lv, li) => { const ss = SECS.filter(s => s.lv === li), t = ss.reduce((a, s) => a + s.sub.length, 0), d = ss.reduce((a, s) => a + s.sub.filter((_, i) => isDone(s, i)).length, 0); return `<div class="lvl"><span>${esc(L(lv[0], lv[1]))}</span><span class="credit">${d}/${t}</span><div class="bar2"><i style="width:${Math.round(d / t * 100)}%"></i></div></div>`; }).join('');
  $('secs').innerHTML = SECS.map(s => { const d = s.sub.filter((_, i) => isDone(s, i)).length, pr = s.sub.some((_, i) => statusOf(s, i) === 'progress'), pc = Math.round(d / s.sub.length * 100), st = d === s.sub.length ? L('Done', 'خلص') : (d || pr) ? L('In progress', 'شغال فيه') : L('Not started', 'لسه'); return `<a class="srow" href="#sec-${s.n}"><span class="n">${s.n}</span><span>${esc(L(s.en, s.ar))}</span><span class="bar2"><i style="width:${pc}%"></i></span><span class="pc">${st}</span></a>`; }).join('');
  $('weak').innerHTML = WEAK.map(w => `<div class="weak"><b>${esc(L(w[0], w[1]))}</b><code class="cmd">${esc(w[2])}</code><button class="btn" data-copy="${esc(w[2])}">${esc(L('Copy', 'انسخ'))}</button></div>`).join('');
  $('heat').innerHTML = SECS.map(s => `<div class="hr"><span class="hl" title="${esc(L(s.en, s.ar))}">${s.n}</span>${s.sub.map((t, i) => { const m = (MASTERY[s.n] || [])[i] || 0; return `<i title="${esc(t)}: ${m}/5" style="background:color-mix(in srgb,var(--acc) ${m * 20}%,var(--bg))"></i>`; }).join('')}</div>`).join('');
  $('ptoc').innerHTML = [['dash', 'Dashboard', 'لوحة التقدم'], ['review', 'Review', 'المراجعة'], ['before', 'Before you start', 'قبل ما تبدأ'], ['roadmap', 'Roadmap', 'الخريطة'], ['next', 'What comes next', 'الخطوة الجاية'], ['tools', 'More in this hub', 'حاجات تانية في الـ hub'], ['help', 'Commands', 'الأوامر']].map(x => `<a href="#${x[0]}">${esc(L(x[1], x[2]))}</a>`).join('') + SECS.map(s => `<a href="#sec-${s.n}">${s.n}. ${esc(L(s.en, s.ar))}</a>`).join('');
  SITE.frame($('dia'), `diagrams/roadmap-${lang}.html`);
  reviewUI();
 }
 document.addEventListener('click', e => {
  const c = e.target.closest('[data-copy]'); if (c) { const t = c.dataset.copy; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => H.toast(L('Copied. Paste it in a new chat.', 'اتنسخ. الصقه في شات جديد.'))).catch(() => H.toast(t)); }
 });
 document.addEventListener('change', e => { const t = e.target.closest('[data-t]'); if (t) { tick[t.dataset.t] = t.checked; H.LS.set('hub-ticks', JSON.stringify(tick)); render(); } });
 $('b-md').addEventListener('click', e => { e.preventDefault(); HUB.closePops();
  let md = `# ${L('Computer fundamentals roadmap', 'خريطة أساسيات الكمبيوتر')}\n\n## ${L('Before you start', 'قبل ما تبدأ')}\n` + PRE.map(p => `- ${L(p[0], p[1])}: ${L(p[3], p[4])}`).join('\n') + '\n';
  LV.forEach((lv, li) => { md += `\n## ${L(lv[0], lv[1])}\n`; SECS.filter(s => s.lv === li).forEach(s => { md += `\n### ${s.n}. ${L(s.en, s.ar)} (${s.h}h)\n` + s.sub.map(t => `- [ ] ${t}: \`start topic: ${s.n}. ${s.en.split(' and ')[0]} > ${t}\``).join('\n') + `\n- ${L('Milestone', 'المشروع')}: ${L(s.ms[0], s.ms[1])}\n`; }); });
  md += `\n## ${L('What comes next', 'الخطوة الجاية')}\n` + NEXT.map(n => `- ${L(n[0], n[1])}: \`${n[2]}\``).join('\n') + '\n';
  H.download('Computer-fundamentals-roadmap.md', md, 'text/markdown');
 });
 window.TUTOR = { name: L('Roadmap tutor', 'مدرّس الخريطة'), key: 'hub-home', ids: () => ['dash', 'review', 'before', 'roadmap', 'next', ...SECS.map(s => 'sec-' + s.n)], context: () => 'Learning hub main page. Roadmap sections:\n' + SECS.map(s => `${s.n}. ${s.en} (needs ${s.pre.join(',') || 'nothing'}; ${s.h}h): ${s.sub.join('; ')}`).join('\n') + '\nPrerequisites: ' + PRE.map(p => p[0] + ' = ' + p[3]).join('; ') + '\nNext: ' + NEXT.map(n => n[0]).join('; ') + `\nProgress (sample): streak ${STREAK} days, ${HOURS} hours, Section 0 Part 1 archived.` };
 // ---- language practice card: follows the practice language ----
 const PH = {
  en: [['Let me walk you through how this works.', 'خليني أشرحلك ده بيشتغل إزاي.'], ['The trade-off here is speed versus reliability.', 'المقايضة هنا بين السرعة والموثوقية.'], ['Can you clarify what happens when the input is null?', 'ممكن توضح إيه اللي بيحصل لما الدخل يبقى null؟']],
  de: [['Lass mich dir erklären, wie das funktioniert.', 'خليني أشرحلك ده بيشتغل إزاي.'], ['Der Kompromiss ist Geschwindigkeit gegen Zuverlässigkeit.', 'المقايضة هي السرعة قصاد الموثوقية.'], ['Kannst du erklären, was passiert, wenn der Wert null ist?', 'ممكن توضح إيه اللي بيحصل لما القيمة تبقى null؟']],
  tr: [['Bunun nasıl çalıştığını sana anlatayım.', 'خليني أشرحلك ده بيشتغل إزاي.'], ['Buradaki ödünleşim hız ile güvenilirlik arasında.', 'المقايضة هنا بين السرعة والموثوقية.'], ['Değer null olduğunda ne olduğunu açıklayabilir misin?', 'ممكن توضح إيه اللي بيحصل لما القيمة تبقى null؟']],
  fr: [['Laisse-moi t\'expliquer comment ça marche.', 'خليني أشرحلك ده بيشتغل إزاي.'], ['Le compromis ici, c\'est la vitesse contre la fiabilité.', 'المقايضة هنا هي السرعة قصاد الموثوقية.'], ['Peux-tu préciser ce qui se passe quand la valeur est nulle ?', 'ممكن توضح إيه اللي بيحصل لما القيمة تبقى null؟']]
 };
 const TLN = { en: ['English', 'الإنجليزي'], de: ['German', 'الألماني'], tr: ['Turkish', 'التركي'], fr: ['French', 'الفرنساوي'] };
 let phi = 0;
 function practice() {
  const t = H.target, p = PH[t][phi % PH[t].length];
  $('pr-h').textContent = L(`Practice ${TLN[t][0]}: phrase of the day`, `اتمرن على ${TLN[t][1]}: جملة النهارده`);
  $('pr-ph').textContent = p[0]; $('pr-ph').lang = t; $('pr-tr').textContent = p[1];
  $('pr-play').textContent = '▶ ' + L('Listen', 'استمع'); $('pr-slow').textContent = L('Slow', 'ببطء'); $('pr-sh').textContent = L('Shadow it', 'قلّد النطق'); $('pr-next').textContent = L('Next phrase', 'جملة تانية');
 }
 $('pr-play').onclick = () => H.say($('pr-ph').textContent, 1, H.target);
 $('pr-slow').onclick = () => H.say($('pr-ph').textContent, 0.7, H.target);
 $('pr-sh').onclick = () => window.toolkitOpen && toolkitOpen('shadow', $('pr-ph').textContent, 'Phrase of the day');
 $('pr-next').onclick = () => { phi++; practice(); };
 $('pr-change').onclick = () => { const b = $('b-learn'); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => b.click(), 300); };
 document.addEventListener('targetchange', () => { phi = 0; practice(); $('practice').classList.add('reading'); setTimeout(() => $('practice').classList.remove('reading'), 1500); });
 document.addEventListener('langchange', practice);
 practice();
 window.TK.topic = 'Computer fundamentals learning hub';
 document.addEventListener('langchange', render);
 render();
}
