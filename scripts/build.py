"""Build a self-contained GitHub Pages site from the preserved public assets."""
from pathlib import Path
import argparse
import hashlib
import json
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--out', default='docs')
parser.add_argument('--base', default='/almo-rael/')
args = parser.parse_args()
base = '/' + args.base.strip('/') + '/' if args.base.strip('/') else '/'
out = (ROOT / args.out).resolve()
if not out.is_relative_to(ROOT) or out == ROOT:
    raise SystemExit('Output must be a subdirectory of this repository.')

manifest = json.loads((ROOT / 'original/manifest.json').read_text(encoding='utf-8'))
for item in manifest['files']:
    data = (ROOT / 'original' / item['path']).read_bytes()
    if hashlib.sha256(data).hexdigest() != item['sha256']:
        raise SystemExit(f'Archive integrity check failed: {item["path"]}')

out.mkdir(parents=True, exist_ok=True)
# Remove only stale build files, after resolving and checking the output scope above.
for old in out.iterdir():
    if old.is_dir(): shutil.rmtree(old)
    else: old.unlink()
shutil.copytree(ROOT / 'original/assets', out / 'assets')
if (ROOT / 'public/assets').exists():
    shutil.copytree(ROOT / 'public/assets', out / 'assets', dirs_exist_ok=True)

def asset(name, content, extension):
    digest = hashlib.sha256(content.encode()).hexdigest()[:12]
    filename = f'{name}-{digest}.{extension}'
    (out / 'assets' / filename).write_text(content, encoding='utf-8', newline='\n')
    return filename

interactions = asset('interactions', (ROOT / 'src/interactions.js').read_text(encoding='utf-8'), 'js')
script = (ROOT / 'src/site.js').read_text(encoding='utf-8')
script = script.replace('"./interactions.js"', f'"./{interactions}"')
script = script.replace('/assets/', base + 'assets/')
script_name = asset('site', script, 'js')
styles = '\n'.join((ROOT / 'src' / name).read_text(encoding='utf-8') for name in ('original.css', 'visual-refresh.css', 'acervo.css'))
styles_name = asset('site', styles, 'css')
html = (ROOT / 'original/index.html').read_text(encoding='utf-8')
html = html.replace('/assets/index-7sufMsN2.js', f'{base}assets/{script_name}')
html = html.replace('/assets/index-BaZq3PEY.css', f'{base}assets/{styles_name}')
html = html.replace('href="/assets/', f'href="{base}assets/')
html = html.replace('content="#080a0e"', 'content="#eef7ff"')
html = html.replace('Para conhecer a experiência 3D, habilite o JavaScript.', 'Para conhecer todas as soluções, habilite o JavaScript.')
(out / 'index.html').write_text(html, encoding='utf-8', newline='\n')
(out / '.nojekyll').touch()
# Old entrypoints are archived, but the live build uses only the new source.
for name in ('index-7sufMsN2.js', 'index-BaZq3PEY.css'):
    (out / 'assets' / name).unlink()
print(f'Built {out.name} for {base}; verified {len(manifest["files"])} original hashes.')
