// Whole-site export: builds ONE offline HTML file that contains every page, script, style and diagram
// of the hub. Inside the exported file, pages open in a viewer frame and links between pages keep working.
window.SITE = (function () {
 const PAGES = ['index.html', 'topics/digital-logic-1/index.html', 'interview/index.html', 'code/index.html'];
 const FILES = ['diagrams/roadmap-en.html', 'diagrams/roadmap-ar.html', 'diagrams/refund-en.html', 'diagrams/refund-ar.html', 'diagrams/approval-en.html', 'diagrams/approval-ar.html'];
 const ROOT = window.SITE_ROOT || '';
 const B = window.__BUNDLE || null;
 const P = B ? window.parent : null;
 const here = B ? B.page : null;
 const join = (from, rel) => { const u = new URL(rel, 'https://site.local/' + from); return decodeURIComponent(u.pathname.slice(1)) + (u.hash || ''); };
 // Every link is handled here, on the live site and in the exported file:
 // - #section links scroll inside the page and never change the address (inside the exported file
 //   a plain #link would point at the file itself and show a blank frame);
 // - links to other pages keep the viewer's access key (live) or switch the page inside the file.
 const keepQuery = rel => { const u = new URL(rel, location.href); if (!u.search && location.search) u.search = location.search; return u.href; };
 function goTo(id) {
  const el = document.getElementById(id); if (!el) return false;
  if (el.tagName === 'DETAILS') el.open = true;
  const d = el.parentElement && el.parentElement.closest('details'); if (d) d.open = true;
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  el.classList.add('reading'); setTimeout(() => el.classList.remove('reading'), 1600);
  return true;
 }
 window.SITE_GOTO = goTo;
 document.addEventListener('click', e => {
  const a = e.target.closest('a[href]'); if (!a || a.hasAttribute('data-site-dl') || a.target === '_blank') return;
  const h = a.getAttribute('href'); if (!h || /^(https?:|mailto:|tel:|javascript:)/i.test(h)) return;
  if (h[0] === '#') { e.preventDefault(); if (h.length > 1) goTo(decodeURIComponent(h.slice(1))); window.HUB && HUB.closePops && HUB.closePops(); window.closePops && window.closePops(); return; }
  e.preventDefault();
  if (B) { const to = join(here, h), path = to.split('#')[0]; if (P.__SITE && P.__SITE.pages[path]) P.__go(to); return; }
  location.assign(keepQuery(h));
 }, true);
 // When a page opens with #section in its address, go there.
 if (!B && location.hash.length > 1) addEventListener('load', () => setTimeout(() => goTo(decodeURIComponent(location.hash.slice(1))), 300));
 // Load a diagram (or any site file) into an iframe, here or inside the exported file.
 function frame(el, rel) {
  if (!el) return;
  if (B) { const path = join(here, rel); const html = P.__SITE && P.__SITE.files[path]; if (html) { el.removeAttribute('src'); el.srcdoc = html; return; } }
  el.src = B ? rel : keepQuery(rel);
 }
 const scr = 'scr' + 'ipt', endScr = '</' + scr + '>';
 const safe = js => js.replace(/<\/script/gi, '<\\/' + scr);
 async function get(path) { const r = await fetch(B ? ROOT + path : keepQuery(ROOT + path), { cache: 'no-store' }); if (!r.ok) throw new Error('fetch ' + path + ' ' + r.status); return r.text(); }
 async function inlinePage(path, prog) {
  let html = await get(path);
  const refs = [...html.matchAll(/<script src="([^"]+)"><\/script>|<link rel="stylesheet" href="([^"]+)">/g)];
  for (const m of refs) {
   const rel = m[1] || m[2], file = join(path, rel);
   if (/^https?:/.test(rel)) continue;
   const body = await get(file);
   html = html.split(m[0]).join(m[1] ? '<' + scr + '>' + safe(body) + endScr : '<style>' + body.replace(/<\/style/gi, '<\\/style') + '</style>');
   prog && prog();
  }
  // tell the page it runs inside the exported file
  return html.replace('<head>', '<head><' + scr + '>window.__BUNDLE={page:' + JSON.stringify(path) + '};' + endScr);
 }
 const SHELL = (title, json) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>html,body{margin:0;height:100%;background:#ffe3dc}iframe{border:0;width:100%;height:100%;display:block}</style></head>
<body><iframe id="v" title="${title}"></iframe>
<${scr} type="application/json" id="site">${json}${endScr}
<${scr}>
window.__SITE=JSON.parse(document.getElementById('site').textContent);
window.__go=function(to){var p=to.split('#'),path=p[0],hash=p[1];if(!__SITE.pages[path])return;var f=document.getElementById('v');
 f.onload=function(){try{document.title=f.contentDocument.title;if(hash){var el=f.contentDocument.getElementById(hash);el&&el.scrollIntoView()}}catch(e){}};
 f.srcdoc=__SITE.pages[path];try{history.replaceState(null,'','#'+to)}catch(e){}};
window.__self=function(){var d=document.documentElement.cloneNode(true);var f=d.querySelector('#v');f.removeAttribute('srcdoc');return '<!DOCTYPE html>\\n'+d.outerHTML};
__go(decodeURIComponent(location.hash.slice(1))||'index.html');
${endScr}</body></html>`;
 async function build(onProgress) {
  if (B && P.__self) return P.__self();
  const site = { pages: {}, files: {} }; let done = 0; const total = PAGES.length + FILES.length;
  const tick = () => onProgress && onProgress(done, total);
  for (const p of PAGES) { site.pages[p] = await inlinePage(p); done++; tick(); }
  for (const f of FILES) { site.files[f] = await get(f); done++; tick(); }
  const json = JSON.stringify(site).replace(/</g, '\\u003c');
  return SHELL('Computer fundamentals learning hub (offline)', json);
 }
 async function download() {
  const H = window.HUB, L = H ? H.L : (e => e), toast = H ? H.toast : (m => {});
  toast(L('Building the full site…', 'بنجهز الموقع كله…'));
  try {
   const html = await build((d, t) => toast(L(`Building the full site… ${d}/${t}`, `بنجهز الموقع كله… ${d}/${t}`)));
   if (H && H.download) await H.download('Computer-fundamentals-learning-hub.html', html, 'text/html');
  } catch (e) { toast(L('Could not prepare the site file (', 'مش قادر يجهز ملف الموقع (') + String(e && e.message || e).slice(0, 80) + L('). Reload the page and try again.', '). اعمل reload للصفحة وجرّب تاني.')); }
 }
 document.addEventListener('click', e => { if (e.target.closest('[data-site-dl]')) { e.preventDefault(); window.HUB && HUB.closePops && HUB.closePops(); download(); } });
 return { frame, build, download, bundled: !!B };
})();
