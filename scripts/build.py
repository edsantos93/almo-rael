"""Build the original Vercel page; adapt asset URLs only for GitHub Pages."""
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

# Root asset URLs include the repository path on GitHub Pages. Everything
# else, including the CSS and 3D chunk, is preserved without transformations.
for source, target in [
    ('index.html', 'index.html'),
    ('site.js', 'assets/index-7sufMsN2.js'),
]:
    data = (ROOT / 'src' / source).read_bytes()
    data = data.replace(b'/assets/', base.encode('utf-8') + b'assets/')
    (out / target).write_bytes(data)
shutil.copyfile(ROOT / 'src/site.css', out / 'assets/index-BaZq3PEY.css')
(out / '.nojekyll').touch()
print(f'Built {out.name}: original Vercel page, base {base}; '
      f'verified {len(manifest["files"])} original hashes.')
