<div dir="rtl">

# التعلم من الأساس (First Principles Learning)

**مجموعة skills لـ Claude بتاخدك من "عايز أتعلم X" لحد الإتقان: خريطة كاملة، ودروس في الشات من الأساس، وصفحات تفاعلية بتحتفظ بيها، وتحضير للإنترفيو، ومراجعة متباعدة. وكمان بتساعدك تتعلم لغة وإنت بتذاكر.**

[English](README.md) · [التثبيت](INSTALL.md) · [مثال الـ hub](examples/learning-hub) · [المثال كملف HTML واحد](examples/Computer-fundamentals-learning-hub-offline.html) · [مثال وضع الفيديو](examples/video-mode-sample)

## بتشتغل إزاي

</div>

```
start roadmap: Distributed Systems     →  خريطة كاملة + موقع الـ learning hub بتاعك
start topic: 3. Consensus > Raft       →  درس عميق في الشات (شرح، مناقشة، 10+ تمارين)
archive topic                          →  صفحة تفاعلية للموضوع، بتتضاف للـ hub
review · refresh topic · progress      →  مراجعة متباعدة، ترجيع اللي نسيته، تقدمك
interview prep: Backend engineer at X  →  تحليل الفجوات من الـ CV والـ job description، و mock interviews
explain repo: https://github.com/...   →  code hub: كل feature ومسارها، وحط الماوس على أي method تشوف الكود
```

<div dir="rtl">

## الست skills

| الـ Skill | الأمر | بتعمل إيه |
|---|---|---|
| start-roadmap | `start roadmap: X` | بتبحث في الموضوع وتعمل خريطة كاملة: المتطلبات، والمستويات، والأقسام بالتفصيل، والساعات، والمشاريع، والخطوة الجاية. وبتعمل موقع الـ learning hub بلوحة تقدم. |
| deep-topic-session | `start topic: X` | بتشرح موضوع واحد في الشات بس: شرح عميق على أجزاء، ومناقشة سؤال سؤال، و10+ تمارين بتتراجع واحد واحد. |
| topic-archive | `archive topic` | بتحوّل الجلسة لصفحة تفاعلية في الـ hub: درس متحرك، و simulator للكود، ورسومات، وتمارين، وأسئلة وأجوبة، وملخص، وأدوات، ومدرّس، ومعمل لغة. |
| repo-explorer | `explain repo: link` | بتقسم الـ repository لـ features من الكود وتعمل code hub: المسارات، ورسومات Archify، وشرح خطوة بخطوة، وحط الماوس على أي method تشوف الكود بتاعه. |
| interview-prep | `interview prep: role at company` | بتستخدم الـ job description والـ CV: مصفوفة التطابق، وبحث عن الشركة، وخطة تحضير، وقصص STAR، و mock interviews بدرجات، وصفحة تحضير. |
| study-coach | `help` و `review` و `refresh topic:` و `placement test:` و `progress` و `daily plan` و `export cards` | بتربط كل حاجة ببعض: اختبار تحديد مستوى، ومراجعة متباعدة، وترجيع المواضيع المنسية، والتقدم، وتذكير يومي، وتصدير لـ Anki. |

## في كل صفحة

- **شريط مميزات ثابت**: المحتويات، ولغة الصفحة (إنجليزي / عربي)، ولغة التمرين، والشكل (6 ألوان، فاتح / غامق / تلقائي، حجم الخط)، والاستماع، والمدرّس، واضغط واتعلم، والتنزيل، والإعدادات.
- **اضغط واتعلم**: اضغط على أي جملة تترجمها، أو تشرحها، أو تاخد مثال، أو تناقشها، أو تتسأل فيها، أو تسمعها، أو تتمرن على نطقها بدرجة.
- **المدرّس**: ذكاء اصطناعي تتكلم معاه جوه الصفحة: اسأل، واسألني، واعملي interview، وناقشني، واشرحهالي.
- **الاستماع**: الموضوع كله بيتقري بصوت عالي والصفحة بتمشي معاه.
- **تمرين اللغة**: إنجليزي أو ألماني أو تركي أو فرنساوي.
- **تنزيل الموقع كله** في ملف HTML واحد بيشتغل من غير نت.

## التثبيت

شوف [INSTALL.md](INSTALL.md). باختصار: نزّل ملفات الـ `.skill` من [`dist/`](dist) وضيفها في Claude (الإعدادات ← Capabilities ← Skills)، أو ثبّت الـ plugin في Claude Code.

**قبل ما تبدأ**، افتح ملف `SKILL.md` لكل skill وعدّل **Learner profile** اللي في أوله (وظيفتك، ومجالك، ولغتك الأم، واللغة اللي بتتعلمها). القيم الحالية بتوصف صاحب المشروع.

## ملاحظات

- معمولة لتطبيق **Claude** (claude.ai والكمبيوتر والموبايل)، اللي فيه الصفحات بتتعمل كـ artifacts بالصوت والمايك والذكاء الاصطناعي. في Claude Code الـ skills بتاعة الشات بتشتغل، لكن الصفحات محتاجة تطبيق Claude.
- برّه Claude، الصفحة المتنزلة بتستخدم أصوات ومايك المتصفح (Chrome أو Edge)، وميزات الذكاء الاصطناعي محتاجة الـ API key بتاعك، وبيتخزن في المتصفح بس.
- الرسومات معمولة بـ [Archify](https://github.com/tt-a1i/archify) (رخصة Apache-2.0). شوف [NOTICE](NOTICE).

## الرخصة

[MIT](LICENSE).

</div>
