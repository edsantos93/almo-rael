"""Compare every deployed site file with the reviewed GitHub Pages build."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import argparse
import hashlib
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--url', default='https://edsantos93.github.io/almo-rael/')
args = parser.parse_args()
base = args.url.rstrip('/') + '/'
files = [p for p in (ROOT / 'docs').rglob('*') if p.is_file() and p.name != '.nojekyll']

def verify(path):
    relative = path.relative_to(ROOT / 'docs').as_posix()
    with urllib.request.urlopen(base + relative, timeout=30) as response:
        remote = response.read()
    expected = path.read_bytes()
    return relative, hashlib.sha256(remote).digest() == hashlib.sha256(expected).digest()

with ThreadPoolExecutor(max_workers=6) as pool:
    results = list(pool.map(verify, files))
failed = [name for name, matches in results if not matches]
if failed:
    raise SystemExit('Published files differ: ' + ', '.join(failed))
print(f'Public deployment verified: {len(results)} files match the reviewed build byte for byte.')
