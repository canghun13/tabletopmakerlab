#!/usr/bin/env python3
"""Insert partials/header.html and partials/footer.html into every public page.

Run from the repository root after editing either partial:
    python3 tools/build_partials.py
The markup lands inside <div data-partial="header"> / <div data-partial="footer">,
so navigation is plain crawlable HTML. assets/js/site.js only fetches a partial
when its slot is empty, so pages keep working if this script is skipped.
"""
import pathlib, re, sys
root = pathlib.Path(__file__).resolve().parent.parent
parts = {k: (root / 'partials' / f'{k}.html').read_text(encoding='utf-8').strip() for k in ('header', 'footer')}
changed = 0
for page in sorted(root.rglob('*.html')):
    rel = page.relative_to(root).as_posix()
    if rel.startswith(('partials/', '.git/')):
        continue
    src = page.read_text(encoding='utf-8')
    out = src
    for key, html in parts.items():
        pattern = r'<div data-partial="%s">(?:.*?</div><!--/partial-->|\s*</div>)' % key
        out = re.sub(pattern, lambda m, k=key, h=html: f'<div data-partial="{k}">{h}</div><!--/partial-->', out, count=1, flags=re.S)
    if out != src:
        page.write_text(out, encoding='utf-8'); changed += 1
print(f'partials inserted into {changed} page(s)')
