# Makes a smaller WebP copy (photo.jpg -> photo.jpg.webp) of every JPEG and PNG a page shows. The build swaps the copy in
# (src/images.mjs); the originals stay for full-size viewing and social previews. Needs Pillow.
# Run by hand after adding pictures:  node build.mjs && python scripts/optimise-images.py && node build.mjs
import os, re, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC, SITE = ROOT / 'public', ROOT / 'site'

def convert(rel):
    src = PUBLIC / rel.lstrip('/'); out = Path(str(src) + '.webp')
    if not src.exists(): return rel, 0, 0
    before = src.stat().st_size
    if out.exists() and out.stat().st_mtime >= src.stat().st_mtime: return rel, before, out.stat().st_size
    im = Image.open(src); icc = im.info.get('icc_profile')
    im = ImageOps.exif_transpose(im)
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'PA') or 'transparency' in im.info else 'RGB')
    im.save(out, 'WEBP', quality=82, method=6, **({'icc_profile': icc} if icc else {}))
    after = out.stat().st_size
    if after > before * .85: out.unlink(); return rel, before, before  # not worth a second copy
    return rel, before, after

if __name__ == '__main__':
    used = set()
    for f in SITE.rglob('*.html'):
        used |= set(re.findall(r'(?:src=|srcset=|url\()"?(/assets/img/[^"?) ]+\.(?:jpe?g|png))(?=["?) ])', f.read_text(encoding='utf8')))
    with ProcessPoolExecutor(min(4, os.cpu_count() or 1)) as pool: done = list(pool.map(convert, sorted(used), chunksize=4))
    print(f'{len(done)} pictures: {sum(d[1] for d in done)/1e6:.1f} MB -> {sum(d[2] for d in done)/1e6:.1f} MB')
    for r, b, a in sorted(done, key=lambda d: d[1] - d[2], reverse=True)[:8]: print(f'  {b//1000}K -> {a//1000}K {r}')
