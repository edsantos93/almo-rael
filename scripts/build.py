"""Build the Vercel base with requested edits and GitHub Pages asset paths."""
from pathlib import Path
import argparse
import hashlib
import json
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
if out.relative_to(ROOT).parts[0] not in {'docs', '.preview'}:
    raise SystemExit('Output must be docs/ or a directory inside .preview/.')

manifest = json.loads((ROOT / 'original/manifest.json').read_text(encoding='utf-8'))
for item in manifest['files']:
    data = (ROOT / 'original' / item['path']).read_bytes()
    if hashlib.sha256(data).hexdigest() != item['sha256']:
        raise SystemExit(f'Archive integrity check failed: {item["path"]}')

out.mkdir(parents=True, exist_ok=True)
for old in out.iterdir():
    if not old.resolve().is_relative_to(out):
        raise SystemExit(f'Output entry points outside the build directory: {old}')
    if old.is_dir():
        shutil.rmtree(old)
    else:
        old.unlink()
shutil.copytree(ROOT / 'original/assets', out / 'assets')
shutil.copytree(ROOT / 'public/assets', out / 'assets', dirs_exist_ok=True)
interactions = (ROOT / 'src/interactions.js').read_bytes()
(out / 'assets/interactions.js').write_bytes(interactions)
interactions_version = hashlib.sha256(interactions).hexdigest()[:12].encode('ascii')

# Rebase asset paths while leaving the original archive untouched.
for source, target in [
    ('index.html', 'index.html'),
    ('site.js', 'assets/index-7sufMsN2.js'),
]:
    data = (ROOT / 'src' / source).read_bytes()
    if source == 'site.js':
        data = data.replace(b'"./interactions.js"',
                            b'"./interactions.js?v=' + interactions_version + b'"')
    data = data.replace(b'/assets/', base.encode('utf-8') + b'assets/')
    (out / target).write_bytes(data)
styles = (ROOT / 'src/site.css').read_bytes()
styles += b'\n' + (ROOT / 'src/adjustments.css').read_bytes()
styles += b'\n' + (ROOT / 'src/client-adjustments.css').read_bytes()
(out / 'assets/index-BaZq3PEY.css').write_bytes(styles)
# Refresh browser caches when an approved JS/CSS edit is published.
html = (out / 'index.html').read_bytes()
for filename in ('assets/index-7sufMsN2.js', 'assets/index-BaZq3PEY.css'):
    digest = hashlib.sha256((out / filename).read_bytes()).hexdigest()[:12]
    url = (base + filename).encode('utf-8')
    html = html.replace(url, url + b'?v=' + digest.encode('ascii'))
(out / 'index.html').write_bytes(html)
(out / '.nojekyll').touch()
print(f'Built {out.name}: Vercel base with requested edits, base {base}; '
      f'verified {len(manifest["files"])} original hashes.')
