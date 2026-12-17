"""Verify the restored source and build against the original production bytes."""
from pathlib import Path
import argparse
import hashlib
import json

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--out', default='docs')
parser.add_argument('--base', default='/almo-rael/')
args = parser.parse_args()
out = (ROOT / args.out).resolve()
base = '/' + args.base.strip('/') + '/' if args.base.strip('/') else '/'
manifest = json.loads((ROOT / 'original/manifest.json').read_text(encoding='utf-8'))
source_map = {
    'index.html': 'index.html',
    'assets/index-7sufMsN2.js': 'site.js',
    'assets/index-BaZq3PEY.css': 'site.css',
}
rebased = {'index.html', 'assets/index-7sufMsN2.js'}
expected_paths = {item['path'] for item in manifest['files']} | {'.nojekyll'}
actual_paths = {p.relative_to(out).as_posix() for p in out.rglob('*') if p.is_file()}
if actual_paths != expected_paths:
    raise SystemExit(f'Unexpected build file set: missing={expected_paths - actual_paths}, '
                     f'extra={actual_paths - expected_paths}')

for item in manifest['files']:
    original = (ROOT / 'original' / item['path']).read_bytes()
    if hashlib.sha256(original).hexdigest() != item['sha256']:
        raise SystemExit(f'Original archive changed: {item["path"]}')
    if item['path'] in source_map:
        if (ROOT / 'src' / source_map[item['path']]).read_bytes() != original:
            raise SystemExit(f'Source differs from Vercel: {item["path"]}')
    published = (out / item['path']).read_bytes()
    if item['path'] in rebased and base != '/':
        published = published.replace(base.encode('utf-8') + b'assets/', b'/assets/')
    if published != original:
        raise SystemExit(f'Build changes more than the asset base: {item["path"]}')
fonts_root = ROOT / 'original/external/google-fonts'
fonts = json.loads((fonts_root / 'manifest.json').read_text(encoding='utf-8'))
for item in fonts['resources']:
    if hashlib.sha256((fonts_root / item['path']).read_bytes()).hexdigest() != item['sha256']:
        raise SystemExit(f'Font mirror changed: {item["path"]}')
print(f'Exact-copy verification passed: {len(manifest["files"])} production files '
      f'and {len(fonts["resources"])} archived font resources/licenses; '
      'only the hosting prefix differs in HTML and main JS.')
