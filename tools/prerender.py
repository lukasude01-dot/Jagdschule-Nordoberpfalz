"""Baut aus shell.html + app.js fertige HTML-Seiten pro Route (für Google und KI-Crawler).
Aufruf: python3 prerender.py <projektordner>"""
import sys, os, re, json, html, asyncio, threading, http.server, functools, socketserver
from datetime import date
ROOT = os.path.abspath(sys.argv[1]); SITE = 'https://jagdschule-nordoberpfalz.com'
shell = open(os.path.join(ROOT, 'shell.html'), encoding='utf-8').read()

class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def send_head(self):
        p = self.path.split('?')[0].split('#')[0]
        if p == '/' or not os.path.splitext(p)[1]: self.path = '/shell.html'
        return super().send_head()
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT)); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(f'http://127.0.0.1:{port}/'); await pg.wait_for_timeout(800)
        data = await pg.evaluate("""() => {
          const fix = s => { const t = document.createElement('template'); t.innerHTML = s; linkify(t.content); return t.innerHTML; };
          return Object.keys(PAGES).map(r => { const pg = PAGES[r];
            return { r, noindex: !!pg.noindex, desc: pg.desc || '',
              title: r === 'start' ? pg.title : pg.title + ' – Jagdschule Nordoberpfalz',
              main: fix((pg.school && !pg.noSubnav ? subnavHtml(r) : '') + pg.render()),
              nav: fix(navHtml(r, false)), mnav: fix(navHtml(r, true)) }; });
        }""")
        pages = [d['r'] for d in data]
        await b.close()
    if errs: print('Fehler:', errs); sys.exit(1)
    alias = {'kurskonzept','jagdkurs','gelaende','erfolge','westen','weg'}
    def link(m):
        ref = m.group(1)
        if ref.split('/')[0] in pages or ref in alias:
            return 'href="/"' if ref == 'start' else f'href="/{ref}/"' if ref not in alias else m.group(0)
        return m.group(0)
    base = re.sub(r'href="#([a-z/-]+)"', link, shell)
    sitemap = []
    for d in data:
        r = d['r']; url = SITE + ('/' if r == 'start' else f'/{r}/')
        s = base
        s = re.sub(r'<title>.*?</title>', '<title>' + html.escape(d['title']) + '</title>', s, 1)
        e = html.escape(d['desc'], quote=True); t = html.escape(d['title'], quote=True)
        s = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + e, s, 1)
        s = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + e, s, 1)
        s = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + t, s, 1)
        s = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + url, s, 1)
        s = re.sub(r'(<link rel="canonical" href=")[^"]*', lambda m: m.group(1) + url, s, 1)
        s = s.replace('<meta name="robots" content="index, follow">', f'<meta name="robots" content="{"noindex, follow" if d["noindex"] else "index, follow"}">', 1)
        s = s.replace('<nav class="nav" aria-label="Hauptnavigation" data-nav></nav>', f'<nav class="nav" aria-label="Hauptnavigation" data-nav>{d["nav"]}</nav>', 1)
        s = s.replace('<nav aria-label="Mobile Navigation" data-mobile-nav></nav>', f'<nav aria-label="Mobile Navigation" data-mobile-nav>{d["mnav"]}</nav>', 1)
        s = s.replace('<main id="main" tabindex="-1"></main>', f'<main id="main" tabindex="-1">{d["main"]}</main>', 1)
        out = os.path.join(ROOT, 'index.html') if r == 'start' else os.path.join(ROOT, r, 'index.html')
        os.makedirs(os.path.dirname(out), exist_ok=True); open(out, 'w', encoding='utf-8').write(s)
        if not d['noindex']: sitemap.append((url, '1.0' if r == 'start' else '0.8'))
    today = date.today().isoformat()
    open(os.path.join(ROOT, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        ''.join(f'  <url><loc>{u}</loc><lastmod>{today}</lastmod><priority>{pr}</priority></url>\n' for u, pr in sitemap) + '</urlset>\n')
    print('Seiten:', ', '.join(pages)); print('Sitemap:', len(sitemap))
asyncio.run(main()); srv.shutdown()
