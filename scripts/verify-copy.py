"""Verify the untouched archive, source-backed build and archived fonts."""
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
public_files = {p.relative_to(ROOT / 'public').as_posix(): p
                for p in (ROOT / 'public').rglob('*') if p.is_file()}
expected_paths.update(public_files)
expected_paths.add('assets/interactions.js')
actual_paths = {p.relative_to(out).as_posix() for p in out.rglob('*') if p.is_file()}
if actual_paths != expected_paths:
    raise SystemExit(f'Unexpected build file set: missing={expected_paths - actual_paths}, '
                     f'extra={actual_paths - expected_paths}')

for item in manifest['files']:
    original = (ROOT / 'original' / item['path']).read_bytes()
    if hashlib.sha256(original).hexdigest() != item['sha256']:
        raise SystemExit(f'Original archive changed: {item["path"]}')
    expected = original
    if item['path'] in source_map:
        source = (ROOT / 'src' / source_map[item['path']]).read_bytes()
        if item['path'] != 'assets/index-7sufMsN2.js' and source != original:
            raise SystemExit(f'Unmodified source differs from Vercel: {item["path"]}')
        expected = source
        if item['path'] == 'assets/index-BaZq3PEY.css':
            expected += b'\n' + (ROOT / 'src/adjustments.css').read_bytes()
            expected += b'\n' + (ROOT / 'src/client-adjustments.css').read_bytes()
    published = (out / item['path']).read_bytes()
    if item['path'] == 'index.html':
        for filename in ('assets/index-7sufMsN2.js', 'assets/index-BaZq3PEY.css'):
            digest = hashlib.sha256((out / filename).read_bytes()).hexdigest()[:12]
            url = (base + filename).encode('utf-8')
            versioned = url + b'?v=' + digest.encode('ascii')
            if versioned not in published:
                raise SystemExit(f'Incorrect asset version in HTML: {filename}')
            published = published.replace(versioned, url)
    if item['path'] in rebased and base != '/':
        published = published.replace(base.encode('utf-8') + b'assets/', b'/assets/')
    if item['path'] == 'assets/index-7sufMsN2.js':
        digest = hashlib.sha256((ROOT / 'src/interactions.js').read_bytes()).hexdigest()[:12]
        versioned = b'"./interactions.js?v=' + digest.encode('ascii') + b'"'
        if versioned not in published:
            raise SystemExit('Incorrect interactions module version.')
        published = published.replace(versioned, b'"./interactions.js"')
    if published != expected:
        raise SystemExit(f'Build differs from reviewed source: {item["path"]}')
for relative, path in public_files.items():
    if (out / relative).read_bytes() != path.read_bytes():
        raise SystemExit(f'Published media differs from source: {relative}')
if (out / 'assets/interactions.js').read_bytes() != (ROOT / 'src/interactions.js').read_bytes():
    raise SystemExit('Interactions module differs from source.')
media = json.loads((ROOT / 'project-notes/media-restored-2026-12-18.json').read_text(encoding='utf-8'))
for item in media:
    if hashlib.sha256((ROOT / 'public' / item['path']).read_bytes()).hexdigest() != item['sha256']:
        raise SystemExit(f'Restored backup media changed: {item["path"]}')
fonts_root = ROOT / 'original/external/google-fonts'
fonts = json.loads((fonts_root / 'manifest.json').read_text(encoding='utf-8'))
for item in fonts['resources']:
    if hashlib.sha256((fonts_root / item['path']).read_bytes()).hexdigest() != item['sha256']:
        raise SystemExit(f'Font mirror changed: {item["path"]}')
print(f'Copy verification passed: {len(manifest["files"])} archived production files, '
      f'{len(public_files)} curated images '
      f'and {len(fonts["resources"])} archived font resources/licenses; '
      'original archive intact; build matches current source and asset versions.')
