// Bilingual content for Topic 0, Part 1. Each text is {en, ar}.
window.UI = {
 en: {
  title: 'How electricity becomes logic',
  lede: "Topic 0, Part 1. A computer is billions of tiny switches. This page goes from voltage and transistors up to gates, Boolean algebra and De Morgan's laws, and ends with how the same logic shows up in payment code.",
  p1: '1. Electricity to logic', p2: '2. Arithmetic circuits', p3: '3. Data representation', p4: '4. Memory and clock',
  hint: 'Tip: select any sentence to translate it, discuss it, get quizzed, or hear it.',
  lang: 'العربية',
  watch: 'Watch the animated lesson',
  play: 'Play', pause: 'Pause', replay: 'Replay', listen: 'Listen',
  scene: (a, b, c, d) => `Scene ${a} of ${b} · step ${c} of ${d}`,
  narr: 'Listen to the whole topic', narrHint: 'Reads every section aloud in the page language and highlights the paragraph being read.',
  nPlay: 'Listen', nPause: 'Pause', nResume: 'Resume', nStop: 'Stop', nSlow: 'Speed',
  deep: 'The full explanation', sec: 'Listen to this section',
  contents: 'Contents',
  labH: 'Gate lab: run the circuit step by step',
  labP: 'Pick a gate, set inputs A and B, then Run or Step. Each line of code is one gate; the transistor view shows which switches are on and where the output gets its voltage.',
  run: 'Run', step: 'Step', resume: 'Resume', finish: 'Finish', rnd: 'Random inputs',
  tview: 'Transistor view', tviewIdle: 'Shows the switches inside the gate that is running.',
  vars: 'Variables', cost: 'Cost of this circuit', steps: 'steps', gates: 'gates', trans: 'transistors', delays: 'gate delays',
  ready: 'Ready. Set A and B, then tap Run or Step.',
  cheatH: 'Cheat sheet: two voltage levels, a few switches, any logic',
  gate: 'Gate', cmosCost: 'CMOS cost', builtFrom: 'Built from',
  qaH: 'Discussion and practice',
  qaQ: "Check-in question: a fraud rule says: block the payment if it's NOT (domestic OR verified with 3-D Secure). Rewrite it with De Morgan's law, and say which payments it blocks.",
  qaN: 'Answer in the chat. Your answer, the corrected understanding and the 10+ practice problems, each with its own simulation, are added here as we go.',
  tk: { translate: 'Translate', explain: 'Explain simpler', example: 'Example', discuss: 'Discuss', quiz: 'Quiz me', listen: 'Listen', shadow: 'Shadow it' },
  close: 'Close', send: 'Send', mic: 'Mic', typeHere: 'Type your answer…', thinking: 'Thinking…',
  slow: 'Slow', wbw: 'Word by word', repeatOn: 'Repeat: on', repeatOff: 'Repeat: off', stop: 'Stop', listenSlow: 'Listen slowly', record: 'Record',
  shadowHow: '1. Listen. 2. Tap Record and say the sentence. 3. Tap Stop to see how it went.',
  slowTip: 'Slow is good for shadowing: listen, pause, then say it yourself with the same rhythm.',
  matched: '% matched', nothingHeard: 'Nothing was heard. Speak a little louder and closer to the mic.',
  noMic: 'The microphone is not available in this view. Try the Claude desktop app or a Chrome tab.',
  micDenied: 'Microphone permission was declined.', listening: 'Listening…', heard: 'Heard: ',
  brandShort: 'Topic 0 · Part 1', roadmapBtn: 'Roadmap', contents: 'Contents', style: 'Style', voice: 'Voice', palette: 'Colors', mode: 'Mode', size: 'Text size', auto: 'Auto', light: 'Light', dark: 'Dark', speed: 'Speed', read: 'Read one section', tap: 'Tap to learn', eng: 'English',
  pal: { modern: 'Modern', rose: 'Classic rose', ocean: 'Ocean', forest: 'Forest', sand: 'Sand', mono: 'Mono' },
  tapOn: 'Tap to learn is on: tap any sentence to translate, explain, discuss, quiz or listen.', tapOff: 'Tap to learn is off: select text to open the tools.',
  engH: 'English lab: learn English from this topic', engP: 'Practice the English of this page: technical words with pronunciation, listening, speaking, and phrases engineers use at work.',
  tWords: 'Words', tDict: 'Listen and type', tSpeak: 'Speak about it', tPhr: 'Phrases',
  wHelp: 'Tap Practice to review the words as flashcards. "Got it" moves a word up; "Again" brings it back soon.',
  practice: 'Practice cards', reveal: 'Show meaning', gotIt: 'Got it', again: 'Again', box: 'Level', allDone: 'All words reviewed for now. Come back later or practice again.', backList: 'Back to the list',
  dHelp: 'Listen to a sentence from this page, type what you hear, then check.', playS: 'Play', next: 'Next sentence', check: 'Check', typeHeard: 'Type what you heard…', score: 'Score',
  sHelp: 'Pick a section and explain it in English, by voice or typing, as if you were in a stand-up or an interview. Claude gives feedback and a model answer.', pickSec: 'Section', yourAns: 'Your explanation…', feedback: 'Get feedback', model: 'Listen to the model answer',
  pHelp: 'Useful phrases for meetings, code reviews and interviews. Listen, then shadow them.',
  dl: 'Download site', dlWorking: 'Preparing the file…', dlDone: 'Saved. Open the file in Chrome or Edge for every feature.', dlNo: 'The download is not available here. Try again in the Claude app or a browser.',
  settings: 'Settings', setH: 'Settings', setIn: 'You are inside Claude: voice, microphone and Claude answers are built in. Nothing to set up.', setOut: 'You are using the downloaded file. Voice uses your browser. For Claude answers (translate, explain, discuss, quiz), add your own Claude API key.',
  keyL: 'Claude API key', keyN: 'Stored only in this browser, never inside the file. Get a key at console.anthropic.com. Usage is billed to your API account.', modelL: 'Model', save: 'Save', clear: 'Remove key', saved: 'Saved.', cleared: 'Key removed.',
  capIn: 'All features available.', capVoice: 'Voice', capMic: 'Microphone', capAI: 'Claude answers', capNeedKey: 'add an API key',
  noKey: 'Outside Claude, answers need your API key. Open Settings at the top of the page.', badKey: 'The API key was refused. Check it in Settings.', netErr: 'Could not reach Claude. Check your internet connection.',
  rate: 'Too many requests right now. Wait a minute, then try again.', denied: 'Claude answers are turned off for this page.', oops: 'Something went wrong. Close and try again.', noClaude: 'Claude answers are not available in this view.'
 },
 ar: {
  title: 'إزاي الكهرباء بتتحول لمنطق',
  lede: 'الموضوع 0، الجزء 1. الكمبيوتر عبارة عن مليارات من المفاتيح الصغيرة. الصفحة دي بتبدأ من الـ voltage والـ transistors، وتطلع لحد الـ logic gates والـ Boolean algebra وقوانين De Morgan، وبتخلص بإزاي نفس المنطق ده بيظهر في كود الـ payments.',
  p1: '1. من الكهرباء للمنطق', p2: '2. دوائر الحساب', p3: '3. تمثيل البيانات', p4: '4. الذاكرة والـ clock',
  hint: 'نصيحة: حدد أي جملة علشان تترجمها، أو تناقشها، أو تتعمل لك عليها أسئلة، أو تسمعها.',
  lang: 'English',
  watch: 'اتفرج على الدرس المتحرك',
  play: 'تشغيل', pause: 'إيقاف مؤقت', replay: 'إعادة', listen: 'استمع',
  scene: (a, b, c, d) => `المشهد ${a} من ${b} · الخطوة ${c} من ${d}`,
  narr: 'اسمع الموضوع كله', narrHint: 'بيقرا كل الأقسام بصوت عالي بلغة الصفحة، وبيعلّم على الفقرة اللي بتتقري.',
  nPlay: 'استمع', nPause: 'إيقاف مؤقت', nResume: 'كمّل', nStop: 'إيقاف', nSlow: 'السرعة',
  deep: 'الشرح الكامل', sec: 'اسمع القسم ده',
  contents: 'المحتويات',
  labH: 'معمل البوابات: شغّل الدايرة خطوة بخطوة',
  labP: 'اختار بوابة، وحدد المدخلات A و B، وبعدين دوس تشغيل أو خطوة. كل سطر كود هو بوابة واحدة، والـ transistor view بيوريك أنهي مفاتيح شغالة والخرج بياخد الـ voltage منين.',
  run: 'تشغيل', step: 'خطوة', resume: 'كمّل', finish: 'للآخر', rnd: 'مدخلات عشوائية',
  tview: 'منظر الترانزستورات', tviewIdle: 'بيوريك المفاتيح اللي جوه البوابة اللي شغالة دلوقتي.',
  vars: 'المتغيرات', cost: 'تكلفة الدايرة دي', steps: 'خطوات', gates: 'بوابات', trans: 'ترانزستورات', delays: 'تأخير بوابات',
  ready: 'جاهز. حدد A و B، وبعدين دوس تشغيل أو خطوة.',
  cheatH: 'ملخص: مستويين voltage، شوية مفاتيح، وأي منطق تحبه',
  gate: 'البوابة', cmosCost: 'التكلفة في CMOS', builtFrom: 'مبنية من',
  qaH: 'المناقشة والتمارين',
  qaQ: 'سؤال للمراجعة: قاعدة fraud بتقول: اقفل الدفع لو NOT (domestic OR متأكد بـ 3-D Secure). اكتبها تاني بقانون De Morgan، وقول أنهي مدفوعات هتتقفل.',
  qaN: 'جاوب في الشات. إجابتك، والفهم الصح، والـ 10+ تمارين، كل واحد بالمحاكاة بتاعته، هيتضافوا هنا واحدة واحدة.',
  tk: { translate: 'ترجمة', explain: 'اشرحها أبسط', example: 'مثال', discuss: 'ناقش', quiz: 'اسألني', listen: 'استمع', shadow: 'قلّد النطق' },
  close: 'إغلاق', send: 'إرسال', mic: 'مايك', typeHere: 'اكتب إجابتك…', thinking: 'بيفكر…',
  slow: 'ببطء', wbw: 'كلمة كلمة', repeatOn: 'تكرار: شغال', repeatOff: 'تكرار: مقفول', stop: 'إيقاف', listenSlow: 'استمع ببطء', record: 'سجّل',
  shadowHow: '1. اسمع. 2. دوس سجّل وقول الجملة. 3. دوس إيقاف علشان تشوف النتيجة.',
  slowTip: 'السرعة البطيئة مفيدة للـ shadowing: اسمع، وقف، وبعدين قولها بنفس الإيقاع.',
  matched: '% متطابق', nothingHeard: 'مفيش صوت اتسمع. اتكلم بصوت أعلى شوية وقرّب من المايك.',
  noMic: 'المايك مش متاح هنا. جرّب تطبيق Claude على الكمبيوتر أو تاب في Chrome.',
  micDenied: 'إذن المايك اترفض.', listening: 'بيسمع…', heard: 'اتسمع: ',
  brandShort: 'الموضوع 0 · الجزء 1', roadmapBtn: 'الخريطة', contents: 'المحتويات', style: 'الشكل', voice: 'الصوت', palette: 'الألوان', mode: 'الوضع', size: 'حجم الخط', auto: 'تلقائي', light: 'فاتح', dark: 'غامق', speed: 'السرعة', read: 'اقرا قسم واحد', tap: 'اضغط واتعلم', eng: 'الإنجليزي',
  pal: { modern: 'حديث', rose: 'وردي كلاسيك', ocean: 'محيط', forest: 'غابة', sand: 'رملي', mono: 'أبيض وأسود' },
  tapOn: 'وضع "اضغط واتعلم" شغال: اضغط على أي جملة علشان تترجمها أو تشرحها أو تناقشها أو تتسأل فيها أو تسمعها.', tapOff: 'وضع "اضغط واتعلم" مقفول: حدد النص علشان تفتح الأدوات.',
  engH: 'معمل الإنجليزي: اتعلم إنجليزي من الموضوع ده', engP: 'اتمرن على إنجليزي الصفحة دي: كلمات تقنية بنطقها، واستماع، وكلام، وجمل المهندسين بيستخدموها في الشغل.',
  tWords: 'كلمات', tDict: 'اسمع واكتب', tSpeak: 'اتكلم عنه', tPhr: 'جمل',
  wHelp: 'دوس "تمرين" علشان تراجع الكلمات كـ flashcards. "عرفتها" بتطلّع الكلمة مستوى، و"تاني" بترجعها قريب.',
  practice: 'تمرين بالكروت', reveal: 'وريني المعنى', gotIt: 'عرفتها', again: 'تاني', box: 'المستوى', allDone: 'راجعت كل الكلمات دلوقتي. ارجع بعدين أو اتمرن تاني.', backList: 'ارجع للقايمة',
  dHelp: 'اسمع جملة من الصفحة، واكتب اللي سمعته، وبعدين دوس تحقق.', playS: 'تشغيل', next: 'جملة تانية', check: 'تحقق', typeHeard: 'اكتب اللي سمعته…', score: 'النتيجة',
  sHelp: 'اختار قسم واشرحه بالإنجليزي، بالصوت أو بالكتابة، كأنك في stand-up أو interview. Claude هيديك feedback وإجابة نموذجية.', pickSec: 'القسم', yourAns: 'شرحك…', feedback: 'هات الـ feedback', model: 'اسمع الإجابة النموذجية',
  pHelp: 'جمل مفيدة للاجتماعات والـ code reviews والـ interviews. اسمعها وبعدين قلّدها.',
  dl: 'تنزيل الموقع', dlWorking: 'بنجهز الملف…', dlDone: 'اتحفظ. افتح الملف في Chrome أو Edge علشان كل المميزات تشتغل.', dlNo: 'التنزيل مش متاح هنا. جرّب تاني من تطبيق Claude أو من المتصفح.',
  settings: 'الإعدادات', setH: 'الإعدادات', setIn: 'إنت جوه Claude: الصوت والمايك وإجابات Claude شغالين من غير أي إعداد.', setOut: 'إنت بتستخدم الملف اللي نزلته. الصوت بيشتغل من المتصفح. علشان إجابات Claude (الترجمة والشرح والمناقشة والأسئلة) ضيف الـ API key بتاعك.',
  keyL: 'Claude API key', keyN: 'بيتخزن في المتصفح ده بس، عمره ما بيتحط جوه الملف. تقدر تجيب key من console.anthropic.com. الاستخدام بيتحسب على حساب الـ API بتاعك.', modelL: 'الموديل', save: 'حفظ', clear: 'امسح الـ key', saved: 'اتحفظ.', cleared: 'الـ key اتمسح.',
  capIn: 'كل المميزات متاحة.', capVoice: 'الصوت', capMic: 'المايك', capAI: 'إجابات Claude', capNeedKey: 'ضيف API key',
  noKey: 'برّه Claude، الإجابات محتاجة الـ API key بتاعك. افتح الإعدادات فوق في الصفحة.', badKey: 'الـ API key اترفض. راجعه في الإعدادات.', netErr: 'مش قادر يوصل لـ Claude. راجع الإنترنت.',
  rate: 'طلبات كتير دلوقتي. استنى دقيقة وجرّب تاني.', denied: 'إجابات Claude مقفولة للصفحة دي.', oops: 'حصلت مشكلة. اقفل وجرّب تاني.', noClaude: 'إجابات Claude مش متاحة هنا.'
 }
};

// Deep content. Block kinds: p, ul, ol, code, table {head, rows}, fig (function name + args), note.
window.CONTENT = [
{ id: 'why-binary',
 en: { h: 'Why computers use only two voltage levels', b: [
  { p: 'Inside a chip, information travels as voltage on tiny wires. In principle a wire could carry any voltage, so why not use ten levels for the digits 0 to 9? Because every real wire is noisy. Nearby wires couple into it, temperature changes resistance, the power supply ripples, and transistors are never perfectly identical. With ten levels the gaps between them are tiny, so a little noise turns a 6 into a 7.' },
  { p: 'With only two levels, the circuit asks just one question: is this voltage high or low? That leaves a huge safety gap between the two answers. This choice, called digital or binary logic, trades efficiency per wire for reliability, and reliability wins: a billion gates each making one tiny mistake per second would be useless.' },
  { fig: ['volt', 2.6, 'a 1 after noise'] },
  { p: 'Engineers define four voltages for every logic family. For a 3.3 V system the typical numbers are:' },
  { table: { head: ['Name', 'Meaning', 'Typical value'], rows: [
   ['VOH', 'the lowest voltage an output guarantees when it drives a 1', '2.4 V or more'],
   ['VIH', 'the lowest voltage an input still accepts as a 1', '2.0 V'],
   ['VIL', 'the highest voltage an input still accepts as a 0', '0.8 V'],
   ['VOL', 'the highest voltage an output gives when it drives a 0', '0.4 V or less']] } },
  { p: 'The noise margins are the gaps between what outputs promise and what inputs accept: NM high = VOH − VIH = 0.4 V, and NM low = VIL − VOL = 0.4 V. Noise smaller than that can never flip a bit. Voltages between VIL and VIH form the forbidden zone: an input there might read as 0 or 1, so circuits must only read a wire after it has settled.' },
  { p: 'Digital gates also regenerate the signal. A gate that receives a slightly weak 1 at 2.6 V outputs a clean, strong 1 near 3.3 V. Noise does not pile up from gate to gate the way it does in analog audio, where every copy adds hiss. This regeneration is why a signal can pass through thousands of gates and still be perfect.' },
  { p: 'Why not three levels (ternary)? It has been built, for example the Soviet Setun computer in 1958, and in theory it packs more information per wire. In practice the margins shrink, the transistors needed are more complex, and the whole industry of tools, memory and designs is binary. Two levels map perfectly onto a transistor that is either fully on or fully off.' }
 ] },
 ar: { h: 'ليه الكمبيوتر بيستخدم مستويين voltage بس', b: [
  { p: 'جوه الشريحة، المعلومة بتتنقل على شكل voltage على أسلاك صغيرة جداً. نظرياً السلك ممكن يشيل أي voltage، طب ليه مانستخدمش عشر مستويات للأرقام من 0 لـ 9؟ لأن كل سلك حقيقي فيه noise. الأسلاك اللي جنبه بتأثر عليه، والحرارة بتغير المقاومة، ومصدر الكهرباء بيتذبذب، والترانزستورات عمرها ما بتبقى متطابقة تماماً. مع عشر مستويات المسافة بينهم بتبقى صغيرة جداً، فشوية noise يحولوا الـ 6 لـ 7.' },
  { p: 'مع مستويين بس، الدايرة بتسأل سؤال واحد: الـ voltage ده عالي ولا واطي؟ وده بيسيب مسافة أمان كبيرة جداً بين الإجابتين. الاختيار ده، اللي اسمه digital أو binary logic، بيضحي بكفاءة السلك الواحد علشان الموثوقية، والموثوقية هي اللي بتكسب: مليار بوابة كل واحدة بتغلط غلطة صغيرة كل ثانية يبقى الجهاز ملوش لازمة.' },
  { fig: ['volt', 2.6, 'a 1 after noise'] },
  { p: 'المهندسين بيحددوا أربع قيم voltage لكل عيلة logic. في نظام 3.3 V القيم المعتادة هي:' },
  { table: { head: ['الاسم', 'المعنى', 'القيمة المعتادة'], rows: [
   ['VOH', 'أقل voltage الخرج بيضمنه لما يطلع 1', '2.4 V أو أكتر'],
   ['VIH', 'أقل voltage الدخل لسه بيقبله على إنه 1', '2.0 V'],
   ['VIL', 'أعلى voltage الدخل لسه بيقبله على إنه 0', '0.8 V'],
   ['VOL', 'أعلى voltage الخرج بيطلعه لما يطلع 0', '0.4 V أو أقل']] } },
  { p: 'الـ noise margins هي المسافة بين اللي الخرج بيوعد بيه واللي الدخل بيقبله: NM high = VOH − VIH = 0.4 V، و NM low = VIL − VOL = 0.4 V. أي noise أصغر من كده مستحيل يقلب bit. القيم اللي بين VIL و VIH هي المنطقة الممنوعة (forbidden zone): الدخل فيها ممكن يتقري 0 أو 1، علشان كده الدواير لازم تقرا السلك بعد ما يستقر بس.' },
  { p: 'كمان البوابات الـ digital بتعيد بناء الإشارة (regeneration). بوابة بيوصلها 1 ضعيف شوية عند 2.6 V بتطلع 1 نضيف وقوي قريب من 3.3 V. الـ noise مابيتراكمش من بوابة للتانية زي ما بيحصل في الصوت الـ analog، اللي كل نسخة منه بتزود الوشوشة. وده السبب إن الإشارة ممكن تعدي على آلاف البوابات وتفضل سليمة.' },
  { p: 'طب ليه مش تلات مستويات (ternary)؟ اتعملت فعلاً، زي كمبيوتر Setun السوفيتي سنة 1958، ونظرياً بتشيل معلومات أكتر في السلك. عملياً الـ margins بتصغر، والترانزستورات المطلوبة أعقد، وكل صناعة الأدوات والذاكرة والتصميمات binary. والمستويين بيركبوا بالظبط على ترانزستور يا شغال على الآخر يا مقفول على الآخر.' }
 ] } },

{ id: 'transistor',
 en: { h: 'Inside a transistor: a switch made of silicon', b: [
  { p: 'Pure silicon barely conducts. Engineers dope it: they add a tiny amount of other atoms. Phosphorus adds spare electrons and makes n-type silicon (negative carriers). Boron leaves "holes", missing electrons that behave like positive carriers, and makes p-type silicon.' },
  { p: 'A MOSFET (metal-oxide-semiconductor field-effect transistor) has three terminals: source, drain and gate. The source and drain are doped regions. Between them is the channel area, and above it sits the gate, separated by an insulating layer of oxide only a few atoms thick. No current flows through the gate itself; its voltage creates an electric field.' },
  { fig: ['sw', 0, 1] },
  { ul: [
   'nMOS: when the gate voltage rises above the threshold voltage (Vth, often around 0.3 to 0.5 V in modern chips), the field pulls electrons into a thin layer under the gate. That layer is the channel, and current can now flow from drain to source. Gate = 1 means ON.',
   'pMOS: the mirror image. It conducts with holes, and it turns ON when the gate is low. Gate = 0 means ON.',
   'Holes move about two to three times slower than electrons, so a pMOS is usually made wider than an nMOS to carry the same current.'] },
  { p: 'Treating a transistor as an ideal on/off switch is an abstraction. A real one has some resistance when on, leaks a little when off, and takes time to charge the tiny capacitance of its gate. Those three facts explain heat, battery drain and speed limits, as you will see below.' },
  { p: 'Scale: an Apple M-series or a modern server CPU has tens of billions of transistors. Process names like "3 nm" are mostly marketing labels today; the real gate structures are larger, but still only a few dozen atoms across in places. At this size, quantum tunneling lets electrons leak through the oxide, which is one reason leakage power became a major problem.' }
 ] },
 ar: { h: 'جوه الترانزستور: مفتاح معمول من السيليكون', b: [
  { p: 'السيليكون النقي بالعافية بيوصّل الكهرباء. المهندسين بيعملوله doping: بيضيفوا كمية صغيرة جداً من ذرات تانية. الفوسفور بيضيف إلكترونات زيادة ويعمل n-type silicon (حاملات سالبة). البورون بيسيب "holes"، يعني إلكترونات ناقصة بتتصرف كأنها حاملات موجبة، ويعمل p-type silicon.' },
  { p: 'الـ MOSFET له تلات أطراف: source و drain و gate. الـ source والـ drain مناطق معمول لها doping. بينهم منطقة الـ channel، وفوقيها الـ gate، ومفصول عنها بطبقة عازلة من الأكسيد سمكها كام ذرة بس. مفيش تيار بيعدي في الـ gate نفسه؛ الـ voltage بتاعه بيعمل مجال كهربي.' },
  { fig: ['sw', 0, 1] },
  { ul: [
   'nMOS: لما voltage الـ gate يعدي الـ threshold voltage (Vth، غالباً حوالي 0.3 لـ 0.5 V في الشرايح الحديثة)، المجال بيشد الإلكترونات في طبقة رفيعة تحت الـ gate. الطبقة دي هي الـ channel، ودلوقتي التيار يقدر يعدي من الـ drain للـ source. يعني gate = 1 معناها ON.',
   'pMOS: العكس بالظبط. بيوصّل بالـ holes، وبيشتغل ON لما الـ gate يكون واطي. يعني gate = 0 معناها ON.',
   'الـ holes بتتحرك أبطأ من الإلكترونات بحوالي 2 لـ 3 مرات، علشان كده الـ pMOS غالباً بيتعمل أعرض من الـ nMOS علشان يشيل نفس التيار.'] },
  { p: 'إننا نعامل الترانزستور كمفتاح on/off مثالي ده تبسيط (abstraction). الحقيقي فيه مقاومة وهو شغال، وبيسرّب شوية وهو مقفول، وبياخد وقت علشان يشحن الـ capacitance الصغيرة بتاعة الـ gate. التلات حقايق دول بيفسروا السخونية، وخلصان البطارية، وحدود السرعة، زي ما هتشوف تحت.' },
  { p: 'الحجم: معالج Apple M-series أو معالج سيرفر حديث فيه عشرات المليارات من الترانزستورات. أسماء زي "3 nm" النهارده أغلبها أسماء تسويقية؛ التركيبات الحقيقية أكبر، بس في أماكن عرضها كام دستة ذرة بس. في الحجم ده، الـ quantum tunneling بيخلي الإلكترونات تتسرب من خلال الأكسيد، ودي واحدة من أسباب إن الـ leakage power بقى مشكلة كبيرة.' }
 ] } },

{ id: 'cmos',
 en: { h: 'CMOS: building gates from pairs of switches', b: [
  { p: 'CMOS (complementary MOS) builds every gate from two networks. The pull-up network is made of pMOS transistors and connects the output to VDD (logic 1). The pull-down network is made of nMOS transistors and connects the output to ground (logic 0). For every input combination exactly one of the two networks conducts.' },
  { fig: ['cmos', 'NAND', 1, 0] },
  { p: 'The two networks are duals of each other: where the pull-down has transistors in series, the pull-up has them in parallel, and the other way round. In a NAND gate the two nMOS are in series, so the output goes to 0 only when A AND B are both 1. The two pMOS are in parallel, so either input being 0 is enough to pull the output to 1.' },
  { p: 'Why does CMOS naturally produce inverting gates (NOT, NAND, NOR)? Because an nMOS pulls down when its input is high: a high input pushes the output low. To get a non-inverting AND you add an inverter after a NAND, which costs 2 extra transistors and one extra gate delay. That is why chip designers think in NAND and NOR, not AND and OR.' },
  { p: 'Because the two networks are never on together, there is no direct path from VDD to ground when the gate is idle. An idle CMOS gate uses almost no power. Power is spent mostly when the output switches, charging or discharging the wires and gates it drives. This was the reason CMOS replaced older designs in the 1980s.' }
 ] },
 ar: { h: 'CMOS: بناء البوابات من أزواج مفاتيح', b: [
  { p: 'الـ CMOS (complementary MOS) بيبني كل بوابة من شبكتين. شبكة الـ pull-up معمولة من ترانزستورات pMOS وبتوصّل الخرج بالـ VDD (يعني 1). شبكة الـ pull-down معمولة من ترانزستورات nMOS وبتوصّل الخرج بالأرضي (يعني 0). ومع كل مجموعة مدخلات، شبكة واحدة بس من الاتنين هي اللي بتوصّل.' },
  { fig: ['cmos', 'NAND', 1, 0] },
  { p: 'الشبكتين عكس بعض (duals): مكان ما الـ pull-down فيها ترانزستورات على التوالي (series)، الـ pull-up بيبقى فيها على التوازي (parallel)، والعكس. في بوابة NAND الاتنين nMOS على التوالي، فالخرج بيبقى 0 بس لما A و B يبقوا الاتنين 1. والاتنين pMOS على التوازي، فيكفي إن أي مدخل يبقى 0 علشان الخرج يتشد لـ 1.' },
  { p: 'ليه الـ CMOS بيطلع بوابات بتعكس (NOT و NAND و NOR) بشكل طبيعي؟ لأن الـ nMOS بيشد لتحت لما الدخل بتاعه يكون عالي: الدخل العالي بيخلي الخرج واطي. علشان تعمل AND مابتعكسش لازم تحط inverter بعد الـ NAND، وده بيكلف 2 ترانزستور زيادة وتأخير بوابة زيادة. علشان كده مصممين الشرايح بيفكروا بـ NAND و NOR، مش AND و OR.' },
  { p: 'وعلشان الشبكتين عمرهم ما بيشتغلوا مع بعض، مفيش طريق مباشر من الـ VDD للأرضي والبوابة واقفة. بوابة CMOS واقفة بتصرف طاقة تقريباً صفر. الطاقة بتتصرف أغلبها لما الخرج يتقلب، علشان يشحن أو يفضّي الأسلاك والبوابات اللي بعده. وده السبب إن الـ CMOS خد مكان التصميمات القديمة في الثمانينات.' }
 ] } },

{ id: 'gates',
 en: { h: 'The basic gates and what they cost', b: [
  { p: 'Every logic gate is defined completely by its truth table: the output for every possible combination of inputs. With two inputs there are only four rows.' },
  { table: { head: ['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'], rows: [
   ['0', '0', '0', '0', '1', '1', '0', '1'], ['0', '1', '0', '1', '1', '0', '1', '0'], ['1', '0', '0', '1', '1', '0', '1', '0'], ['1', '1', '1', '1', '0', '0', '0', '1']] } },
  { ul: [
   'NOT (inverter): flips its input. 2 transistors.',
   'AND: 1 only if all inputs are 1. In CMOS it is a NAND plus an inverter, 6 transistors.',
   'OR: 1 if at least one input is 1. A NOR plus an inverter, 6 transistors.',
   'NAND and NOR: the natural CMOS gates, 4 transistors each for two inputs.',
   'XOR (exclusive OR): 1 when the inputs differ. It answers "are these two bits different?" and is the core of addition, parity checks and many checksums. About 12 transistors in an optimized cell, 16 if built from four NANDs.',
   'XNOR: 1 when the inputs are equal. It is the equality comparator for one bit.'] },
  { p: 'Gates can have more than two inputs (fan-in). A 4-input NAND puts 4 nMOS in series, but every extra transistor in series adds resistance and slows the gate, so designers rarely go beyond 3 or 4 inputs and build wider functions as trees of smaller gates.' },
  { p: 'In circuit diagrams a small circle (a "bubble") on a gate means inversion. A NAND symbol is an AND shape with a bubble on its output.' }
 ] },
 ar: { h: 'البوابات الأساسية وتكلفتها', b: [
  { p: 'كل logic gate بتتعرّف بالكامل من الـ truth table بتاعها: الخرج لكل مجموعة مدخلات ممكنة. مع مدخلين فيه أربع صفوف بس.' },
  { table: { head: ['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'], rows: [
   ['0', '0', '0', '0', '1', '1', '0', '1'], ['0', '1', '0', '1', '1', '0', '1', '0'], ['1', '0', '0', '1', '1', '0', '1', '0'], ['1', '1', '1', '1', '0', '0', '0', '1']] } },
  { ul: [
   'NOT (inverter): بيقلب الدخل. 2 ترانزستور.',
   'AND: بتطلع 1 بس لو كل المدخلات 1. في الـ CMOS هي NAND وبعدها inverter، يعني 6 ترانزستور.',
   'OR: بتطلع 1 لو مدخل واحد على الأقل 1. يعني NOR وبعدها inverter، 6 ترانزستور.',
   'NAND و NOR: البوابات الطبيعية في الـ CMOS، 4 ترانزستور لكل واحدة بمدخلين.',
   'XOR (exclusive OR): بتطلع 1 لما المدخلات تختلف. بتجاوب على "هل الـ bit دول مختلفين؟" وهي أساس الجمع، والـ parity checks، وكتير من الـ checksums. حوالي 12 ترانزستور في خلية متظبطة، و 16 لو اتبنت من أربع NAND.',
   'XNOR: بتطلع 1 لما المدخلات تتساوى. هي مقارن المساواة لـ bit واحد.'] },
  { p: 'البوابات ممكن يبقى ليها أكتر من مدخلين (fan-in). بوابة NAND بأربع مدخلات بتحط 4 nMOS على التوالي، بس كل ترانزستور زيادة على التوالي بيزود المقاومة ويبطّأ البوابة، علشان كده المصممين نادراً ما بيعدوا 3 أو 4 مدخلات، وبيبنوا الدوال الأكبر على شكل شجرة من بوابات أصغر.' },
  { p: 'في رسومات الدواير، الدايرة الصغيرة ("bubble") على البوابة معناها عكس. رمز الـ NAND هو شكل AND وعلى خرجه bubble.' }
 ] } },

{ id: 'timing',
 en: { h: 'Timing: propagation delay, fan-out and the critical path', b: [
  { p: 'A gate does not react instantly. When an input changes, the transistors must charge or discharge the capacitance of the wires and of the gates that come next. The time from an input change to a stable output is the propagation delay, typically a few picoseconds to tens of picoseconds in a modern chip.' },
  { p: 'Fan-out is how many gate inputs one output drives. Every extra input is extra capacitance to charge, so high fan-out makes a gate slower. Designers insert buffers (pairs of inverters) to split a heavily loaded signal.' },
  { p: 'Signals ripple through layers of gates. The longest chain of gate delays between two storage elements is the critical path, and it sets the maximum clock speed: the clock period must be longer than the critical path delay, or a register would capture a value before it is ready. In the gate lab below, the "gate delays" counter is exactly this depth: XOR built from NANDs is 3 gates deep.' },
  { p: 'While inputs change, outputs can flicker through wrong values for a moment. These short pulses are called glitches or hazards. Synchronous design hides them by only capturing values at the clock edge, after everything has settled. You will build that idea in Part 4.' }
 ] },
 ar: { h: 'التوقيت: الـ propagation delay والـ fan-out والـ critical path', b: [
  { p: 'البوابة مابتستجيبش في نفس اللحظة. لما الدخل يتغير، الترانزستورات لازم تشحن أو تفضّي الـ capacitance بتاعة الأسلاك والبوابات اللي بعدها. الوقت من تغير الدخل لحد ما الخرج يستقر اسمه propagation delay، وغالباً من كام picosecond لعشرات الـ picoseconds في الشريحة الحديثة.' },
  { p: 'الـ fan-out هو عدد مدخلات البوابات اللي خرج واحد بيسوقها. كل مدخل زيادة يعني capacitance زيادة لازم تتشحن، فالـ fan-out العالي بيبطّأ البوابة. المصممين بيحطوا buffers (أزواج inverters) علشان يقسموا إشارة عليها حمل كبير.' },
  { p: 'الإشارات بتعدي على طبقات من البوابات. أطول سلسلة تأخير بوابات بين عنصرين تخزين اسمها critical path، وهي اللي بتحدد أقصى سرعة للـ clock: فترة الـ clock لازم تبقى أطول من تأخير الـ critical path، وإلا الـ register هيلقط قيمة قبل ما تجهز. في معمل البوابات تحت، عداد "تأخير بوابات" هو العمق ده بالظبط: الـ XOR المبنية من NAND عمقها 3 بوابات.' },
  { p: 'وإحنا المدخلات بتتغير، الخرج ممكن يرعش بقيم غلط للحظة. النبضات القصيرة دي اسمها glitches أو hazards. التصميم الـ synchronous بيخبيها بإنه مابيلقطش القيم غير عند حافة الـ clock، بعد ما كل حاجة تستقر. هتبني الفكرة دي في الجزء 4.' }
 ] } },

{ id: 'power',
 en: { h: 'Power: why chips get hot', b: [
  { p: 'Each time a gate output switches, it charges a small capacitance C to the supply voltage V. The dynamic power of a chip is approximately:' },
  { code: 'P_dynamic = α × C × V² × f\n\nα = activity factor (fraction of gates switching each cycle)\nC = total switched capacitance\nV = supply voltage\nf = clock frequency' },
  { p: 'Voltage appears squared. Lowering V from 1.2 V to 0.9 V cuts dynamic power by almost half. That is why phones lower the voltage when idle, and why low-power cores run at lower voltage and frequency.' },
  { p: 'There is also static (leakage) power: transistors that are supposed to be off still leak a tiny current, and with billions of them it adds up, especially when hot.' },
  { p: 'For decades, Dennard scaling meant that smaller transistors needed lower voltage, so power per area stayed constant while speed rose. Around 2005 voltage stopped scaling because of leakage, so raising the clock frequency would have melted the chip. Clock speeds have stayed near 3 to 5 GHz ever since, and the industry turned to more cores, wider execution and specialized hardware instead. Software engineers felt this as "the free lunch is over": single-thread code stopped getting faster each year, and concurrency became necessary.' }
 ] },
 ar: { h: 'الطاقة: ليه الشرايح بتسخن', b: [
  { p: 'كل مرة خرج بوابة يتقلب، بيشحن capacitance صغيرة C لحد voltage المصدر V. الـ dynamic power للشريحة تقريباً:' },
  { code: 'P_dynamic = α × C × V² × f\n\nα = activity factor (fraction of gates switching each cycle)\nC = total switched capacitance\nV = supply voltage\nf = clock frequency' },
  { p: 'الـ voltage موجود متربع. لو نزلت V من 1.2 V لـ 0.9 V، الـ dynamic power بيقل للنص تقريباً. علشان كده الموبايلات بتنزل الـ voltage وهي مش شغالة، والـ cores الموفّرة بتشتغل بـ voltage و frequency أقل.' },
  { p: 'وفيه كمان static power أو leakage: الترانزستورات اللي المفروض مقفولة لسه بتسرّب تيار صغير جداً، ومع مليارات منها الموضوع بيكبر، خصوصاً لما الشريحة تسخن.' },
  { p: 'لعقود، الـ Dennard scaling كان معناه إن الترانزستورات الأصغر محتاجة voltage أقل، فالطاقة لكل مساحة تفضل ثابتة والسرعة تزيد. حوالي سنة 2005 الـ voltage وقف يقل بسبب الـ leakage، فرفع الـ clock frequency كان هيسيّح الشريحة. سرعات الـ clock من ساعتها ثابتة حوالي 3 لـ 5 GHz، والصناعة راحت لعدد cores أكبر وتنفيذ أعرض وhardware متخصص. مهندسين البرمجيات حسوا بده في جملة "the free lunch is over": الكود اللي بيشتغل على thread واحد بطّل يسرع كل سنة، والـ concurrency بقت ضرورة.' }
 ] } },

{ id: 'universal',
 en: { h: 'Universal gates: everything from NAND', b: [
  { p: 'A set of gates is functionally complete if it can build any Boolean function. {AND, OR, NOT} is complete because any truth table can be written as an OR of ANDs. Surprisingly, NAND alone is complete, and so is NOR alone.' },
  { code: 'NOT A    = A NAND A\nA AND B  = (A NAND B) NAND (A NAND B)\nA OR B   = (A NAND A) NAND (B NAND B)\nA XOR B  = n1 = A NAND B\n           (A NAND n1) NAND (B NAND n1)' },
  { p: 'This matters in practice. Chip factories provide a standard cell library, and NAND and NOR cells are the cheapest and fastest. Synthesis tools turn a design written in Verilog into a network of these cells. Flash memory is even named after the gate structure of its cells: NAND flash and NOR flash.' },
  { p: 'Note the XOR construction: the shared intermediate n1 saves a gate. Reusing intermediate results is the same idea as common subexpression elimination in a compiler.' }
 ] },
 ar: { h: 'البوابات الشاملة: كل حاجة من NAND', b: [
  { p: 'مجموعة البوابات بتبقى functionally complete لو تقدر تبني أي Boolean function. المجموعة {AND, OR, NOT} كاملة لأن أي truth table ممكن تتكتب على شكل OR لمجموعة AND. والمفاجأة إن الـ NAND لوحدها كاملة، والـ NOR لوحدها كمان.' },
  { code: 'NOT A    = A NAND A\nA AND B  = (A NAND B) NAND (A NAND B)\nA OR B   = (A NAND A) NAND (B NAND B)\nA XOR B  = n1 = A NAND B\n           (A NAND n1) NAND (B NAND n1)' },
  { p: 'ده مهم عملياً. مصانع الشرايح بتوفر standard cell library، وخلايا الـ NAND والـ NOR هي الأرخص والأسرع. أدوات الـ synthesis بتحوّل التصميم المكتوب بـ Verilog لشبكة من الخلايا دي. حتى الـ flash memory متسمية على اسم تركيب الخلايا بتاعتها: NAND flash و NOR flash.' },
  { p: 'لاحظ طريقة بناء الـ XOR: الناتج الوسيط المشترك n1 بيوفّر بوابة. إعادة استخدام النتائج الوسيطة هي نفس فكرة الـ common subexpression elimination في الـ compiler.' }
 ] } },

{ id: 'algebra',
 en: { h: 'Boolean algebra: the rules for simplifying logic', b: [
  { p: 'George Boole described this algebra in 1854, long before electronics. In 1937 Claude Shannon showed that it describes switching circuits exactly, which founded digital circuit design. Variables are 0 or 1; · means AND, + means OR, and ¬ (or a bar) means NOT.' },
  { table: { head: ['Law', 'AND form', 'OR form'], rows: [
   ['Identity', 'A · 1 = A', 'A + 0 = A'],
   ['Null (annulment)', 'A · 0 = 0', 'A + 1 = 1'],
   ['Idempotent', 'A · A = A', 'A + A = A'],
   ['Complement', 'A · ¬A = 0', 'A + ¬A = 1'],
   ['Involution', '¬¬A = A', ''],
   ['Commutative', 'A · B = B · A', 'A + B = B + A'],
   ['Associative', '(A · B) · C = A · (B · C)', '(A + B) + C = A + (B + C)'],
   ['Distributive', 'A · (B + C) = A·B + A·C', 'A + B·C = (A + B) · (A + C)'],
   ['Absorption', 'A · (A + B) = A', 'A + A·B = A'],
   ["De Morgan", '¬(A · B) = ¬A + ¬B', '¬(A + B) = ¬A · ¬B']] } },
  { p: 'Notice the duality principle: swap AND with OR and 0 with 1 in any law, and you get another valid law. Also note the second distributive law, A + B·C = (A + B)·(A + C). It has no equivalent in ordinary arithmetic, so it surprises people.' },
  { p: 'Absorption is the one engineers use most when cleaning up conditions. A + A·B = A says: if A alone is enough, adding "or A and B" changes nothing. In code: if (isAdmin || (isAdmin && isActive)) is just if (isAdmin).' }
 ] },
 ar: { h: 'الجبر البولياني: قواعد تبسيط المنطق', b: [
  { p: 'جورج بول وصف الجبر ده سنة 1854، قبل الإلكترونيات بكتير. وسنة 1937 كلود شانون أثبت إنه بيوصف دواير المفاتيح بالظبط، وده كان أساس تصميم الدواير الـ digital. المتغيرات 0 أو 1؛ والـ · معناها AND، والـ + معناها OR، والـ ¬ (أو شَرطة فوق) معناها NOT.' },
  { table: { head: ['القانون', 'شكل AND', 'شكل OR'], rows: [
   ['Identity', 'A · 1 = A', 'A + 0 = A'],
   ['Null (annulment)', 'A · 0 = 0', 'A + 1 = 1'],
   ['Idempotent', 'A · A = A', 'A + A = A'],
   ['Complement', 'A · ¬A = 0', 'A + ¬A = 1'],
   ['Involution', '¬¬A = A', ''],
   ['Commutative', 'A · B = B · A', 'A + B = B + A'],
   ['Associative', '(A · B) · C = A · (B · C)', '(A + B) + C = A + (B + C)'],
   ['Distributive', 'A · (B + C) = A·B + A·C', 'A + B·C = (A + B) · (A + C)'],
   ['Absorption', 'A · (A + B) = A', 'A + A·B = A'],
   ['De Morgan', '¬(A · B) = ¬A + ¬B', '¬(A + B) = ¬A · ¬B']] } },
  { p: 'لاحظ مبدأ الـ duality: بدّل AND بـ OR و 0 بـ 1 في أي قانون، هتطلع بقانون تاني صحيح. ولاحظ كمان قانون التوزيع التاني، A + B·C = (A + B)·(A + C). ملوش مقابل في الحساب العادي، علشان كده بيفاجئ الناس.' },
  { p: 'الـ Absorption هو أكتر قانون المهندسين بيستخدموه وهما بينضفوا الشروط. A + A·B = A معناها: لو A لوحدها كفاية، إضافة "أو A و B" مابتغيرش حاجة. في الكود: if (isAdmin || (isAdmin && isActive)) هي نفسها if (isAdmin).' }
 ] } },

{ id: 'sop',
 en: { h: 'From a truth table to a circuit, and simplifying it', b: [
  { p: 'Any truth table can be turned into a circuit mechanically. For every row where the output is 1, write an AND term (a minterm) that is true only for that row, then OR all those terms together. This is the sum of products (SOP) form.' },
  { p: 'Example: a payment needs a review if at least two of three risk signals fire: new device (D), unusual country (C), large amount (L). This is the majority function.' },
  { table: { head: ['D', 'C', 'L', 'Review'], rows: [['0', '0', '0', '0'], ['0', '0', '1', '0'], ['0', '1', '0', '0'], ['0', '1', '1', '1'], ['1', '0', '0', '0'], ['1', '0', '1', '1'], ['1', '1', '0', '1'], ['1', '1', '1', '1']] } },
  { code: 'SOP:        ¬D·C·L + D·¬C·L + D·C·¬L + D·C·L\nSimplified: D·C + D·L + C·L\n\nboolean needsReview = (d && c) || (d && l) || (c && l);' },
  { p: 'The raw SOP has 4 terms of 3 inputs each; the simplified form has 3 terms of 2 inputs. Fewer gates, fewer transistors, shorter delays. Engineers simplify with the algebra laws, or visually with a Karnaugh map, a grid that places neighbouring rows next to each other so that groups can be circled. Real tools use algorithms such as Espresso for circuits with many inputs.' },
  { p: 'The dual form, product of sums (POS), ANDs together OR terms, one for each row where the output is 0. Which is smaller depends on whether the function has more 1s or more 0s.' }
 ] },
 ar: { h: 'من الـ truth table لدايرة، وإزاي نبسطها', b: [
  { p: 'أي truth table ممكن تتحول لدايرة بطريقة ميكانيكية. لكل صف الخرج فيه 1، اكتب حد AND (اسمه minterm) يبقى صح للصف ده بس، وبعدين اعمل OR لكل الحدود دي مع بعض. ده اسمه sum of products أو SOP.' },
  { p: 'مثال: الدفع محتاج مراجعة لو على الأقل اتنين من تلات إشارات خطر اشتغلوا: جهاز جديد (D)، دولة غريبة (C)، مبلغ كبير (L). دي اسمها majority function.' },
  { table: { head: ['D', 'C', 'L', 'مراجعة'], rows: [['0', '0', '0', '0'], ['0', '0', '1', '0'], ['0', '1', '0', '0'], ['0', '1', '1', '1'], ['1', '0', '0', '0'], ['1', '0', '1', '1'], ['1', '1', '0', '1'], ['1', '1', '1', '1']] } },
  { code: 'SOP:        ¬D·C·L + D·¬C·L + D·C·¬L + D·C·L\nSimplified: D·C + D·L + C·L\n\nboolean needsReview = (d && c) || (d && l) || (c && l);' },
  { p: 'الـ SOP الخام فيه 4 حدود كل واحد بـ 3 مدخلات؛ الشكل المبسط فيه 3 حدود كل واحد بمدخلين. بوابات أقل، ترانزستورات أقل، وتأخير أقصر. المهندسين بيبسطوا بقوانين الجبر، أو بالنظر بالـ Karnaugh map، وهي جدول بيحط الصفوف المتجاورة جنب بعض علشان تقدر تعمل دواير على المجموعات. الأدوات الحقيقية بتستخدم خوارزميات زي Espresso للدواير اللي فيها مدخلات كتير.' },
  { p: 'الشكل المقابل، product of sums أو POS، بيعمل AND لحدود OR، حد لكل صف الخرج فيه 0. أنهي واحد أصغر بيعتمد على إن الدالة فيها 1 أكتر ولا 0 أكتر.' }
 ] } },

{ id: 'demorgan',
 en: { h: "De Morgan's laws in depth", b: [
  { p: "Augustus De Morgan stated these two laws in the 1800s. They tell you how to push a NOT through a group: negate every part and swap AND with OR." },
  { code: '¬(A · B) = ¬A + ¬B     "not both"   = "at least one is not"\n¬(A + B) = ¬A · ¬B     "not either" = "neither"' },
  { p: 'Proof by truth table: list all four combinations of A and B, compute both sides, and they match in every row. Because there are only finitely many combinations, a truth table is a complete proof in Boolean logic.' },
  { table: { head: ['A', 'B', '¬(A·B)', '¬A + ¬B', '¬(A+B)', '¬A · ¬B'], rows: [['0', '0', '1', '1', '1', '1'], ['0', '1', '1', '1', '0', '0'], ['1', '0', '1', '1', '0', '0'], ['1', '1', '0', '0', '0', '0']] } },
  { p: 'The laws extend to any number of variables: ¬(A · B · C · …) = ¬A + ¬B + ¬C + …, and the same for OR. A NAND gate is therefore the same as an OR gate with inverted inputs. Designers use this "bubble pushing" to move inversions around a circuit until it maps onto cheap NAND and NOR cells.' },
  { p: 'In code, De Morgan turns a negated compound condition into guard clauses that are easier to read and to log one by one:' },
  { code: '// approve only if valid AND within limit\nif (!(cardValid && amount <= limit)) reject();\n\n// De Morgan: each failure on its own, easy to log\nif (!cardValid)      reject("invalid card");\nif (amount > limit)  reject("over limit");' },
  { p: 'The classic mistake is negating the parts but forgetting to swap the operator: writing !cardValid && amount > limit. That rejects only when both checks fail, so a valid card over its limit gets approved.' }
 ] },
 ar: { h: 'قوانين De Morgan بالتفصيل', b: [
  { p: 'أوغسطس دي مورجان كتب القانونين دول في القرن الـ 19. بيقولولك إزاي تدخّل NOT جوه مجموعة: اعكس كل جزء وبدّل AND بـ OR.' },
  { code: '¬(A · B) = ¬A + ¬B     "not both"   = "at least one is not"\n¬(A + B) = ¬A · ¬B     "not either" = "neither"' },
  { p: 'الإثبات بالـ truth table: اكتب الأربع احتمالات لـ A و B، احسب الطرفين، هتلاقيهم متطابقين في كل صف. وعلشان عدد الاحتمالات محدود، الـ truth table تعتبر إثبات كامل في المنطق البولياني.' },
  { table: { head: ['A', 'B', '¬(A·B)', '¬A + ¬B', '¬(A+B)', '¬A · ¬B'], rows: [['0', '0', '1', '1', '1', '1'], ['0', '1', '1', '1', '0', '0'], ['1', '0', '1', '1', '0', '0'], ['1', '1', '0', '0', '0', '0']] } },
  { p: 'القوانين بتمتد لأي عدد متغيرات: ¬(A · B · C · …) = ¬A + ¬B + ¬C + …، ونفس الكلام للـ OR. يعني بوابة NAND هي نفسها بوابة OR مدخلاتها معكوسة. المصممين بيستخدموا الـ "bubble pushing" ده علشان يحركوا العكس جوه الدايرة لحد ما تركب على خلايا NAND و NOR الرخيصة.' },
  { p: 'في الكود، De Morgan بيحوّل الشرط المركب المعكوس لـ guard clauses أسهل في القراية وفي الـ logging واحدة واحدة:' },
  { code: '// approve only if valid AND within limit\nif (!(cardValid && amount <= limit)) reject();\n\n// De Morgan: each failure on its own, easy to log\nif (!cardValid)      reject("invalid card");\nif (amount > limit)  reject("over limit");' },
  { p: 'الغلطة الكلاسيكية إنك تعكس الأجزاء وتنسى تبدّل العلامة: تكتب !cardValid && amount > limit. ده بيرفض بس لما الشرطين يفشلوا مع بعض، فكارت صالح فوق الحد بتاعه بيتوافق عليه.' }
 ] } },

{ id: 'code',
 en: { h: 'The same logic in your code: logical vs bitwise operators', b: [
  { p: 'Programming languages expose gates directly. In Java, && || ! work on booleans, and & | ^ ~ work on every bit of an integer at once: a 64-bit long AND is 64 AND gates running in parallel inside the ALU.' },
  { table: { head: ['Operator', 'Meaning', 'Short-circuits?'], rows: [
   ['a && b', 'logical AND', 'yes: b is skipped if a is false'],
   ['a || b', 'logical OR', 'yes: b is skipped if a is true'],
   ['a & b', 'bitwise AND (also non-short-circuit AND on booleans)', 'no: both sides run'],
   ['a | b', 'bitwise OR', 'no'],
   ['a ^ b', 'bitwise XOR', 'no'],
   ['~a', 'bitwise NOT', 'n/a']] } },
  { p: 'Short-circuiting is a control-flow feature, not just logic. Order matters: if (user != null && user.isActive()) is safe, but swapping the two sides throws a NullPointerException. Put cheap and protective checks first, and expensive checks (a database call, a fraud API) last.' },
  { p: 'Bitmasks store many flags in one integer, as in Unix file permissions:' },
  { code: 'static final int CAN_REFUND  = 1 << 0;  // 0b001\nstatic final int CAN_PAYOUT  = 1 << 1;  // 0b010\nstatic final int CAN_EXPORT  = 1 << 2;  // 0b100\n\nint perms = CAN_REFUND | CAN_EXPORT;     // set:   0b101\nboolean ok = (perms & CAN_PAYOUT) != 0;  // test:  false\nperms &= ~CAN_EXPORT;                     // clear: 0b001\nperms ^= CAN_REFUND;                      // toggle: 0b000' },
  { p: 'XOR tricks: x ^ x = 0 and x ^ 0 = x, so XOR-ing a list finds the one value that appears an odd number of times. XOR of all bits gives parity, a simple error check. Checksums and many hash functions mix bits with XOR and shifts.' }
 ] },
 ar: { h: 'نفس المنطق في الكود بتاعك: الـ logical مقابل الـ bitwise operators', b: [
  { p: 'لغات البرمجة بتديك البوابات على طول. في Java، الـ && و || و ! بيشتغلوا على الـ booleans، والـ & و | و ^ و ~ بيشتغلوا على كل bit في الـ integer مرة واحدة: AND لـ long بـ 64 bit هي 64 بوابة AND شغالين بالتوازي جوه الـ ALU.' },
  { table: { head: ['العلامة', 'المعنى', 'بتعمل short-circuit؟'], rows: [
   ['a && b', 'logical AND', 'أيوه: b مش بتتنفذ لو a بـ false'],
   ['a || b', 'logical OR', 'أيوه: b مش بتتنفذ لو a بـ true'],
   ['a & b', 'bitwise AND (وكمان AND من غير short-circuit على الـ booleans)', 'لأ: الطرفين بيتنفذوا'],
   ['a | b', 'bitwise OR', 'لأ'],
   ['a ^ b', 'bitwise XOR', 'لأ'],
   ['~a', 'bitwise NOT', 'لا ينطبق']] } },
  { p: 'الـ short-circuit ده feature في الـ control flow، مش منطق وبس. الترتيب مهم: if (user != null && user.isActive()) آمنة، بس لو بدّلت الطرفين هيطلع NullPointerException. حط الشروط الرخيصة والحامية الأول، والشروط الغالية (call على الـ database، أو fraud API) في الآخر.' },
  { p: 'الـ Bitmasks بتخزن flags كتير في integer واحد، زي صلاحيات الملفات في Unix:' },
  { code: 'static final int CAN_REFUND  = 1 << 0;  // 0b001\nstatic final int CAN_PAYOUT  = 1 << 1;  // 0b010\nstatic final int CAN_EXPORT  = 1 << 2;  // 0b100\n\nint perms = CAN_REFUND | CAN_EXPORT;     // set:   0b101\nboolean ok = (perms & CAN_PAYOUT) != 0;  // test:  false\nperms &= ~CAN_EXPORT;                     // clear: 0b001\nperms ^= CAN_REFUND;                      // toggle: 0b000' },
  { p: 'حيل الـ XOR: x ^ x = 0 و x ^ 0 = x، فلو عملت XOR لليستة كلها هتلاقي القيمة الوحيدة اللي متكررة عدد فردي من المرات. والـ XOR لكل الـ bits بيدي الـ parity، وده فحص أخطاء بسيط. الـ checksums وكتير من الـ hash functions بتخلط الـ bits بالـ XOR والـ shifts.' }
 ] } },

{ id: 'fintech',
 en: { h: 'The FinTech angle: where this logic costs real money', b: [
  { ul: [
   'Rule engines for fraud and risk are Boolean expressions over signals. Normalizing them (De Morgan, absorption) makes them reviewable, testable row by row with a truth table, and cheaper to evaluate when the expensive checks run last.',
   'Negation bugs in authorization (refund, payout, limit checks) are a top source of money-losing incidents. Prefer positive, explicit conditions and guard clauses, and unit-test every row of the truth table for small rules.',
   'SQL uses three-valued logic: TRUE, FALSE and UNKNOWN (NULL). WHERE country NOT IN (\'EG\', NULL) returns no rows at all, because x <> NULL is UNKNOWN, and NOT IN is a chain of ANDs over those comparisons. De Morgan still holds in three-valued logic, but NULL breaks intuition. Use NOT EXISTS or filter NULLs explicitly.',
   'Feature flags and account capabilities are often stored as bitmasks. A wrong mask (using | where & was meant) can silently grant a capability to every account.',
   'Parity and checksums built from XOR protect data in memory (ECC RAM), on disks and over networks. Card numbers use a different check, the Luhn algorithm, which you will meet with arithmetic in Part 2.'] }
 ] },
 ar: { h: 'من ناحية الـ FinTech: فين المنطق ده بيكلف فلوس حقيقية', b: [
  { ul: [
   'محركات القواعد (rule engines) للـ fraud والـ risk هي Boolean expressions على إشارات. لما تبسطها (De Morgan و absorption) بتبقى أسهل في المراجعة، وتقدر تختبرها صف صف بالـ truth table، وأرخص في التنفيذ لما الشروط الغالية تتنفذ في الآخر.',
   'أخطاء العكس في الـ authorization (refund و payout و فحص الحدود) من أكبر أسباب الحوادث اللي بتخسّر فلوس. استخدم شروط موجبة وواضحة و guard clauses، واعمل unit test لكل صف في الـ truth table للقواعد الصغيرة.',
   'الـ SQL بيستخدم منطق بتلات قيم: TRUE و FALSE و UNKNOWN (NULL). الاستعلام WHERE country NOT IN (\'EG\', NULL) مش بيرجّع ولا صف، لأن x <> NULL نتيجتها UNKNOWN، والـ NOT IN عبارة عن سلسلة AND على المقارنات دي. قانون De Morgan لسه صحيح في المنطق ده، بس الـ NULL بيلخبط الحدس. استخدم NOT EXISTS أو شيل الـ NULLs بشكل صريح.',
   'الـ feature flags وصلاحيات الحسابات غالباً بتتخزن كـ bitmasks. mask غلط (تستخدم | مكان &) ممكن يدي صلاحية لكل الحسابات من غير ما حد ياخد باله.',
   'الـ parity والـ checksums المبنية بالـ XOR بتحمي البيانات في الذاكرة (ECC RAM) وعلى الديسكات وعلى الشبكة. أرقام الكروت بتستخدم فحص مختلف اسمه Luhn algorithm، هتقابله مع الحساب في الجزء 2.'] }
 ] } },

{ id: 'myths',
 en: { h: 'Common misconceptions', b: [
  { ul: [
   '"A transistor is a tiny relay." It has no moving parts; an electric field opens or closes a conducting channel, billions of times per second.',
   '"A 1 is exactly 5 V (or 3.3 V)." A 1 is any voltage in an accepted range, and modern cores run near 0.7 to 1.1 V.',
   '"AND is the basic gate." In CMOS, NAND and NOR are basic; AND and OR cost an extra inverter.',
   '"Idle chips still burn full power." Dynamic power comes from switching; idle gates mostly leak, which is why clock gating and power gating save so much.',
   '"Higher GHz always means faster." Clock speed hit a power wall around 2005; performance now comes from parallelism, caches and smarter execution.',
   '"&& and & are the same for booleans." Same result, different behavior: && can skip the right side, & always runs both, which matters for side effects and null checks.'] }
 ] },
 ar: { h: 'أفكار غلط منتشرة', b: [
  { ul: [
   '"الترانزستور ريلاي صغير." مفيهوش أجزاء بتتحرك؛ مجال كهربي بيفتح أو بيقفل channel موصّلة، مليارات المرات في الثانية.',
   '"الـ 1 هو 5 V بالظبط (أو 3.3 V)." الـ 1 هو أي voltage جوه مدى مقبول، والـ cores الحديثة بتشتغل حوالي 0.7 لـ 1.1 V.',
   '"الـ AND هي البوابة الأساسية." في الـ CMOS، الـ NAND والـ NOR هما الأساس؛ الـ AND والـ OR بيكلفوا inverter زيادة.',
   '"الشريحة الواقفة بتصرف طاقة كاملة." الـ dynamic power بييجي من التقليب؛ البوابات الواقفة أغلبها بتسرّب بس، وعلشان كده الـ clock gating والـ power gating بيوفروا كتير.',
   '"الـ GHz الأعلى دايماً أسرع." سرعة الـ clock خبطت في حيطة الطاقة حوالي 2005؛ الأداء دلوقتي بييجي من الـ parallelism والـ caches والتنفيذ الأذكى.',
   '"الـ && والـ & زي بعض على الـ booleans." نفس النتيجة بس سلوك مختلف: الـ && ممكن تتخطى الطرف اليمين، والـ & دايماً بتنفذ الاتنين، وده بيفرق مع الـ side effects وفحص الـ null.'] }
 ] } }
];

// Player captions, by scene and step.
window.CAPS = {
 titles: { en: ['Why binary', 'Transistor as a switch', 'CMOS NOT gate', 'NAND, the universal gate', 'Truth tables', "De Morgan's law", 'The FinTech bug'],
  ar: ['ليه binary', 'الترانزستور كمفتاح', 'بوابة NOT في CMOS', 'NAND البوابة الشاملة', 'جداول الحقيقة', 'قانون De Morgan', 'غلطة الـ FinTech'] },
 en: [
  ['A wire can hold any voltage. Computers read it as only two values: HIGH means 1, LOW means 0.', 'Noise pulls the signal down by half a volt. It is still well inside HIGH, so it still reads as 1.', 'Now the sender drives a 0 at 0.3 V.', 'Noise pushes it up by 0.4 V. Still LOW, still 0. That wide gap between the levels is the noise margin.', 'Values in the forbidden zone only appear briefly while a signal switches. Circuits read the wire after it settles, which is one reason a clock exists.'],
  ['A transistor is a switch controlled by voltage. An nMOS with gate = 0 has no channel, so no current flows.', 'Put a high voltage on the gate and a channel opens. Current flows from source to drain, billions of times per second.', 'A pMOS is the opposite. Gate = 1 turns it OFF.', 'Gate = 0 turns a pMOS ON. Pairing the two opposite types is the trick behind CMOS.'],
  ['A NOT gate is one pMOS above one nMOS. Input A = 0: the pMOS is ON and connects OUT to VDD, so OUT = 1.', 'Input A = 1: the nMOS is ON and connects OUT to ground, so OUT = 0. Only one path conducts at a time, so almost no power is wasted.'],
  ['NAND uses 4 transistors: 2 pMOS in parallel on top, 2 nMOS in series below. A = 1, B = 1: both nMOS are ON, so OUT is pulled to ground: 0.', 'A = 1, B = 0: the pMOS for B is ON. One open path to VDD is enough, so OUT = 1. The series nMOS path is broken.', 'A = 0, B = 0: both pMOS are ON, OUT = 1. NAND gives 0 only when both inputs are 1.', 'NAND is the cheapest gate in CMOS, and it is universal: NOT A = A NAND A, and AND = NAND then NOT. A whole CPU could be built from NAND alone.'],
  ['A truth table lists the output for every input. AND is 1 only when both inputs are 1.', 'OR is 1 when at least one input is 1.', 'XOR is 1 when the inputs differ. It is the heart of binary addition, which comes in Part 2.', 'XOR of equal inputs is 0. That is also why x XOR x = 0, a classic bit trick.'],
  ['To negate an AND, negate each part and flip AND to OR.', 'To negate an OR, negate each part and flip OR to AND.', 'Check one case: A = 1, B = 0. Both sides give 1, and they agree for every input combination.'],
  ['Approve a payment only if the card is valid AND the amount is within the limit. So reject when that is NOT true.', 'Correct rewrite: flip each part AND the operator.', 'A common bug flips the parts but forgets the operator. A valid card over its limit then gets approved: real money lost.']
 ],
 ar: [
  ['السلك ممكن يشيل أي voltage. الكمبيوتر بيقراه على إنه قيمتين بس: HIGH يعني 1، و LOW يعني 0.', 'الـ noise نزّل الإشارة نص volt. لسه جوه منطقة HIGH، فلسه بتتقري 1.', 'دلوقتي المرسل بيطلع 0 عند 0.3 V.', 'الـ noise طلّعها 0.4 V. لسه LOW، لسه 0. المسافة الكبيرة دي بين المستويين هي الـ noise margin.', 'القيم اللي في المنطقة الممنوعة بتظهر لحظة بس والإشارة بتتقلب. الدواير بتقرا السلك بعد ما يستقر، ودي من أسباب وجود الـ clock.'],
  ['الترانزستور مفتاح بيتحكم فيه الـ voltage. الـ nMOS لما الـ gate بتاعه = 0 مفيش channel، فمفيش تيار.', 'حط voltage عالي على الـ gate والـ channel تتفتح. التيار يعدي من الـ source للـ drain، مليارات المرات في الثانية.', 'الـ pMOS العكس. لما الـ gate = 1 بيبقى OFF.', 'لما الـ gate = 0 الـ pMOS بيبقى ON. إننا نجوّز النوعين العكس هو سر الـ CMOS.'],
  ['بوابة NOT هي pMOS فوق nMOS. لو الدخل A = 0: الـ pMOS شغال ON وبيوصّل الخرج بالـ VDD، فالخرج = 1.', 'لو الدخل A = 1: الـ nMOS شغال ON وبيوصّل الخرج بالأرضي، فالخرج = 0. طريق واحد بس بيوصّل كل مرة، فتقريباً مفيش طاقة بتضيع.'],
  ['الـ NAND فيها 4 ترانزستور: 2 pMOS على التوازي فوق، و 2 nMOS على التوالي تحت. A = 1 و B = 1: الاتنين nMOS شغالين، فالخرج بيتشد للأرضي: 0.', 'A = 1 و B = 0: الـ pMOS بتاع B شغال. طريق واحد مفتوح للـ VDD كفاية، فالخرج = 1. وطريق الـ nMOS اللي على التوالي مقطوع.', 'A = 0 و B = 0: الاتنين pMOS شغالين، الخرج = 1. الـ NAND بتطلع 0 بس لما المدخلين يبقوا 1.', 'الـ NAND أرخص بوابة في الـ CMOS، وهي شاملة: NOT A = A NAND A، والـ AND = NAND وبعدها NOT. ممكن تبني CPU كامل من NAND بس.'],
  ['الـ truth table بيكتب الخرج لكل دخل. الـ AND بتطلع 1 بس لما المدخلين يبقوا 1.', 'الـ OR بتطلع 1 لما مدخل واحد على الأقل يبقى 1.', 'الـ XOR بتطلع 1 لما المدخلات تختلف. هي قلب الجمع الـ binary، اللي جاي في الجزء 2.', 'الـ XOR لمدخلات متساوية بتطلع 0. وعلشان كده x XOR x = 0، حيلة bits مشهورة.'],
  ['علشان تعكس AND، اعكس كل جزء وبدّل AND بـ OR.', 'علشان تعكس OR، اعكس كل جزء وبدّل OR بـ AND.', 'جرّب حالة: A = 1 و B = 0. الطرفين بيطلعوا 1، وبيتفقوا في كل الاحتمالات.'],
  ['وافق على الدفع بس لو الكارت صالح AND المبلغ جوه الحد. يعني ارفض لما ده يبقى NOT صحيح.', 'الكتابة الصح: اعكس كل جزء وبدّل العلامة.', 'غلطة شائعة إنك تعكس الأجزاء وتنسى العلامة. ساعتها كارت صالح فوق الحد بتاعه بيتوافق عليه: فلوس حقيقية ضاعت.']
 ]
};

window.CHEAT = {
 rows: { en: [['NOT', '2 transistors', '1 pMOS on top, 1 nMOS below'], ['NAND', '4 transistors', '2 pMOS in parallel, 2 nMOS in series'], ['NOR', '4 transistors', '2 pMOS in series, 2 nMOS in parallel'], ['AND', '6 transistors', 'NAND followed by NOT'], ['OR', '6 transistors', 'NOR followed by NOT'], ['XOR', '16 transistors', '4 NAND gates (optimized cells use about 12)']],
  ar: [['NOT', '2 ترانزستور', '1 pMOS فوق و 1 nMOS تحت'], ['NAND', '4 ترانزستور', '2 pMOS على التوازي و 2 nMOS على التوالي'], ['NOR', '4 ترانزستور', '2 pMOS على التوالي و 2 nMOS على التوازي'], ['AND', '6 ترانزستور', 'NAND وبعدها NOT'], ['OR', '6 ترانزستور', 'NOR وبعدها NOT'], ['XOR', '16 ترانزستور', '4 بوابات NAND (الخلايا المتظبطة حوالي 12)']] },
 keys: { en: [['Why binary', 'Two levels with a wide noise margin survive noise and heat, and every gate regenerates a clean signal.'], ['CMOS saves power', 'Pull-up and pull-down never conduct together; power is spent mainly when gates switch: P ≈ α·C·V²·f.'], ['NAND is universal', 'Any logic, a whole CPU included, can be built from NAND alone. NOT A = A NAND A.'], ["De Morgan's laws", 'NOT (A AND B) = NOT A OR NOT B. NOT (A OR B) = NOT A AND NOT B. Negate every part AND swap the operator.']],
  ar: [['ليه binary', 'مستويين بينهم noise margin كبير بيستحملوا الـ noise والحرارة، وكل بوابة بتعيد بناء إشارة نضيفة.'], ['الـ CMOS بيوفر طاقة', 'الـ pull-up والـ pull-down عمرهم ما بيوصّلوا مع بعض؛ الطاقة بتتصرف أغلبها وقت التقليب: P ≈ α·C·V²·f.'], ['الـ NAND شاملة', 'أي منطق، حتى CPU كامل، ممكن يتبني من NAND بس. NOT A = A NAND A.'], ['قوانين De Morgan', 'NOT (A AND B) = NOT A OR NOT B. و NOT (A OR B) = NOT A AND NOT B. اعكس كل جزء وبدّل العلامة.']] }
};

// English lab content for this topic.
window.ENG = {
 words: [
  { t: 'transistor', ipa: '/trænˈzɪstər/', tip: 'tran-ZIS-ter, stress on the 2nd syllable', ar: 'ترانزستور: مفتاح إلكتروني بيتحكم فيه الـ voltage', ex: 'A transistor is a switch controlled by voltage.' },
  { t: 'voltage', ipa: '/ˈvoʊltɪdʒ/', tip: 'VOHL-tij, the end sounds like "bridge"', ar: 'الجهد الكهربي', ex: 'The voltage drops when the gate switches.' },
  { t: 'threshold', ipa: '/ˈθrɛʃhoʊld/', tip: 'THRESH-hold, soft "th" with the tongue between the teeth', ar: 'الحد أو العتبة', ex: 'The transistor turns on above its threshold voltage.' },
  { t: 'semiconductor', ipa: '/ˌsɛmikənˈdʌktər/', tip: 'sem-ee-kun-DUCK-ter', ar: 'شبه موصل', ex: 'Silicon is a semiconductor.' },
  { t: 'inverter', ipa: '/ɪnˈvɜːrtər/', tip: 'in-VUR-ter, American "r" in the middle', ar: 'عاكس، بوابة NOT', ex: 'An inverter flips a 1 into a 0.' },
  { t: 'Boolean', ipa: '/ˈbuːliən/', tip: 'BOO-lee-un, three syllables', ar: 'بولياني، قيمته true أو false', ex: 'A Boolean value is either true or false.' },
  { t: 'algebra', ipa: '/ˈældʒəbrə/', tip: 'AL-juh-bruh, stress on the 1st syllable', ar: 'الجبر', ex: 'Boolean algebra simplifies logic.' },
  { t: 'negate', ipa: '/nɪˈɡeɪt/', tip: 'nih-GATE, stress on the 2nd syllable', ar: 'يعكس أو ينفي', ex: 'To negate an AND, flip it to an OR.' },
  { t: 'propagation', ipa: '/ˌprɑːpəˈɡeɪʃən/', tip: 'prah-puh-GAY-shun', ar: 'انتشار أو انتقال الإشارة', ex: 'Propagation delay limits the clock speed.' },
  { t: 'latency', ipa: '/ˈleɪtənsi/', tip: 'LAY-tun-see, flap T sounds almost like a soft d', ar: 'زمن التأخير', ex: 'Lower latency means faster responses.' },
  { t: 'leakage', ipa: '/ˈliːkɪdʒ/', tip: 'LEE-kij', ar: 'تسريب', ex: 'Leakage power grows when the chip is hot.' },
  { t: 'capacitance', ipa: '/kəˈpæsɪtəns/', tip: 'kuh-PASS-ih-tunce, stress on the 2nd syllable', ar: 'السعة الكهربية', ex: 'Every wire has a small capacitance to charge.' },
  { t: 'throughput', ipa: '/ˈθruːpʊt/', tip: 'THROO-put, stress on the 1st syllable', ar: 'معدل الإنجاز في وحدة الزمن', ex: 'More cores raised throughput, not single-thread speed.' },
  { t: 'trade-off', ipa: '/ˈtreɪd ɔːf/', tip: 'TRADE-off, stress on the 1st part', ar: 'مقايضة: تكسب حاجة وتخسر حاجة', ex: 'Binary trades efficiency for reliability.' },
  { t: 'circuit', ipa: '/ˈsɜːrkɪt/', tip: 'SUR-kit, the "ui" is silent', ar: 'دايرة كهربية', ex: 'A NAND circuit uses four transistors.' },
  { t: 'evaluate', ipa: '/ɪˈvæljueɪt/', tip: 'ih-VAL-yoo-ate', ar: 'يقيّم أو يحسب', ex: 'Java evaluates the left side of && first.' }
 ],
 phrases: [
  { en: 'Let me walk you through how this works.', ar: 'خليني أشرحلك الموضوع ده بيشتغل إزاي خطوة بخطوة.' },
  { en: 'The trade-off here is speed versus reliability.', ar: 'المقايضة هنا بين السرعة والموثوقية.' },
  { en: 'Under the hood, it is just a pair of switches.', ar: 'من جوه، هي مجرد زوج مفاتيح.' },
  { en: 'That is a good catch. The operator should be OR, not AND.', ar: 'ملاحظة حلوة. العلامة المفروض تبقى OR مش AND.' },
  { en: 'Can you clarify what happens when the input is null?', ar: 'ممكن توضح إيه اللي بيحصل لما الدخل يبقى null؟' },
  { en: 'Let me double-check that edge case before we merge.', ar: 'خليني أراجع الحالة الطرفية دي تاني قبل ما نعمل merge.' },
  { en: 'Yesterday I fixed a negation bug in the refund check.', ar: 'امبارح صلّحت غلطة عكس في فحص الـ refund.' },
  { en: 'In short, NAND is cheap, fast and universal.', ar: 'باختصار، الـ NAND رخيصة وسريعة وشاملة.' }
 ]
};
