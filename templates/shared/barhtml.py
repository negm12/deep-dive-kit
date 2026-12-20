# Generates the features bar markup shared by all hub pages.
I={'toc':'<path d="M4 6h16M4 12h16M4 18h10"/>','lang':'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
'style':'<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.5" fill="currentColor"/><circle cx="12" cy="7.5" r="1.5" fill="currentColor"/><circle cx="15.5" cy="10" r="1.5" fill="currentColor"/>',
'learn':'<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>','tutor':'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
'tap':'<path d="M9 11V5a2 2 0 014 0v6m0-2a2 2 0 014 0v2m-4-2v2m4 0a2 2 0 014 0v3a7 7 0 01-7 7h-1a6 6 0 01-5-3l-3-5a2 2 0 013-2l2 2"/>',
'dl':'<path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/>','home':'<path d="M3 11l9-7 9 7v9H5v-9"/>','set':'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'}
def ic(k,fill=False): return f'<svg viewBox="0 0 24 24" fill="{"currentColor" if fill else "none"}" stroke="currentColor" stroke-width="2">{I[k]}</svg>'
def bar(brand_en,brand_ar,root='',home=False,dl=False):
    h=f'''<nav class="fbar" aria-label="Features bar"><div class="fin">
<a class="brand" href="{root}index.html" data-en="{brand_en}" data-ar="{brand_ar}"></a>'''
    if home: h+=f'<a class="fb" href="{root}index.html">{ic("home")}<span class="lb" data-en="Roadmap" data-ar="الخريطة"></span></a>'
    h+=f'''<button class="fb" id="b-toc" aria-expanded="false" aria-controls="p-toc">{ic("toc")}<span class="lb" data-en="Contents" data-ar="المحتويات"></span></button>
<button class="fb" id="b-lang">{ic("lang")}<span id="b-lang-t"></span></button>
<button class="fb" id="b-style" aria-expanded="false" aria-controls="p-style">{ic("style")}<span class="lb" data-en="Style" data-ar="الشكل"></span></button>
<button class="fb" id="b-learn" aria-expanded="false" aria-controls="p-learn">{ic("learn")}<span id="b-learn-t"></span></button>
<button class="fb play" id="b-listen"><svg viewBox="0 0 24 24" fill="currentColor"><path id="b-listen-i" d="M8 5v14l11-7z"/></svg><span id="b-listen-t"></span></button>
<button class="fb" id="b-tutor">{ic("tutor")}<span class="lb" data-en="Tutor" data-ar="المدرّس"></span></button>
<button class="fb on" id="b-tap" aria-pressed="true">{ic("tap")}<span class="lb" data-en="Tap to learn" data-ar="اضغط واتعلم"></span></button>'''
    h+=f'<button class="fb" id="b-dl" aria-expanded="false" aria-controls="p-dl">{ic("dl")}<span class="lb" data-en="Download" data-ar="تنزيل"></span></button>'
    h+=f'<button class="fb" id="b-set" aria-expanded="false" aria-controls="p-set">{ic("set")}<span class="lb" data-en="Settings" data-ar="الإعدادات"></span></button>'
    h+='''</div><div class="prog" id="prog"></div></nav>
<div class="pop" id="p-toc" role="dialog" aria-label="Contents"><h3 data-en="Contents" data-ar="المحتويات"></h3><div class="plist" id="ptoc"></div></div>
<div class="pop" id="p-style" role="dialog" aria-label="Style"><h3 data-en="Colors" data-ar="الألوان"></h3><div class="sw" id="sw"></div><h3 data-en="Mode" data-ar="الوضع"></h3><div class="seg" id="mode"></div><h3 data-en="Text size" data-ar="حجم الخط"></h3><div class="seg" id="size"><button data-s="0.9">A−</button><button data-s="1">A</button><button data-s="1.15">A+</button></div></div>
<div class="pop" id="p-dl" role="dialog" aria-label="Download"><h3 data-en="Download" data-ar="تنزيل"></h3><div class="plist"><a href="#" data-site-dl data-en="The whole site as one HTML file (works offline)" data-ar="الموقع كله في ملف HTML واحد (بيشتغل من غير نت)"></a>'''+('<a href="#" id="b-md" data-en="The roadmap as Markdown (.md)" data-ar="الخريطة كـ Markdown (.md)"></a>' if dl else '')+'''</div><p class="credit" data-en="Every page, diagram, the toolkit and the Tutor are inside the one file. Open it in Chrome or Edge." data-ar="كل الصفحات والرسومات والأدوات والمدرّس جوه الملف الواحد. افتحه في Chrome أو Edge."></p></div>
<div class="pop" id="p-set" role="dialog" aria-label="Settings"><h3 data-en="Settings" data-ar="الإعدادات"></h3><p id="set-mode" class="credit"></p><div id="set-key"><label class="fl"><span data-en="Claude API key (only for the downloaded file)" data-ar="Claude API key (للملف المتنزل بس)"></span><input id="apikey" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…"></label><p class="credit" data-en="Stored only in this browser, never inside the file. Get one at console.anthropic.com; usage is billed to your API account." data-ar="بيتخزن في المتصفح ده بس، عمره ما بيدخل جوه الملف. تجيبه من console.anthropic.com؛ والاستخدام على حساب الـ API بتاعك."></p><div class="row"><button class="btn pri" id="set-save" data-en="Save" data-ar="حفظ"></button><button class="btn" id="set-clear" data-en="Remove key" data-ar="امسح الـ key"></button></div></div></div>
<div class="pop" id="p-learn" role="dialog" aria-label="Learning language"><h3 data-en="The language you are practicing" data-ar="اللغة اللي بتتمرن عليها"></h3><p class="credit" data-en="This does not translate the page (use the Page button for English or Arabic). It sets the language for translations, the Tutor, the Language corner and the practice card." data-ar="ده مش بيترجم الصفحة (زرار الصفحة للإنجليزي والعربي). ده بيحدد لغة الترجمة والمدرّس وركن اللغة وكارت التمرين."></p><div class="learn-opt" id="learnsel"></div></div>
'''
    return h
def head(title,search,root=''):
    return f'''<!DOCTYPE html>
<html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{search}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{root}shared/base.css"></head><body>
'''
def tail(root=''):
    return f'''<script>window.SITE_ROOT={repr(root)};</script>
<script src="{root}shared/fallback.js"></script>
<script src="{root}shared/bar.js"></script>
<script src="{root}shared/site.js"></script>
'''
