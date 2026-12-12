#!/usr/bin/env python3
"""Tulis ulang src/ui/stage/cast.js dari docs/desain/karakter_ikonik.json (bagian CAST saja)."""
import json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
d = json.load(open(root / 'docs/desain/karakter_ikonik.json', encoding='utf8'))
p = root / 'src/ui/stage/cast.js'
src = p.read_text(encoding='utf8')
rows = []
for c in d:
    pal = (c.get('pal') or [])[:3]
    rows.append(f"  {json.dumps(c['id'])}: {json.dumps([c.get('n',''), pal, c.get('aura') or '', int(c.get('rar') or 0), c.get('g') or ''], ensure_ascii=False)},")
body = 'export const CAST = {\n' + '\n'.join(rows) + '\n};'
src = re.sub(r'export const CAST = \{.*?\n\};', body, src, flags=re.S)
p.write_text(src, encoding='utf8')
print(f'{len(rows)} tokoh ditulis ke {p}')
