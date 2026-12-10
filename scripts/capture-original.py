"""Archive the public Almo Rael build without changing response bytes.

Only assets referenced by the downloaded HTML, JavaScript and CSS are followed.
The site build keeps Google Fonts as an external dependency, as it does upstream.
Uses Python's platform TLS trust store (including Windows), with no TLS bypass.
"""

from collections import deque
from datetime import datetime, timezone
from hashlib import sha256
import json
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit, unquote
from urllib.request import Request, urlopen

BASE = "https://almorael.vercel.app/"
ROOT = Path(__file__).resolve().parents[1] / "original"
TEXT_SUFFIXES = {".html", ".js", ".css", ".json", ".svg", ".webmanifest"}

# Build output uses absolute asset paths as well as relative ES-module imports.
ASSET_PATTERN = re.compile(r'''(?P<quote>["'`])(?P<path>/?assets/[^"'`<>\s]+)(?P=quote)''')
IMPORT_PATTERN = re.compile(r'''(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)["']([^"']+)["']''')
HTML_PATTERN = re.compile(r'''(?:src|href|poster)\s*=\s*["']([^"']+)["']''', re.I)
CSS_PATTERN = re.compile(r'''(?:url\(\s*["']?|@import\s*["'])([^\s"')]+)''', re.I)


def references(text, current_url):
    refs = set()
    for match in ASSET_PATTERN.finditer(text):
        path = match.group("path")
        # Vite preload dependency names are rooted at the build output directory.
        refs.add(urljoin(BASE, path))
    suffix = Path(urlsplit(current_url).path).suffix.lower()
    patterns = [IMPORT_PATTERN] if suffix == ".js" else ([CSS_PATTERN] if suffix == ".css" else [HTML_PATTERN])
    for pattern in patterns:
        for path in pattern.findall(text):
            if suffix == ".js" and not path.startswith((".", "/", "https://")):
                continue
            if "${" not in path and not path.startswith(("data:", "#", "mailto:", "tel:")):
                refs.add(urljoin(current_url, path))
    return refs


def capture():
    ROOT.mkdir(parents=True, exist_ok=True)
    pending = deque([BASE])
    seen = set()
    files = []
    externals = set()
    while pending:
        url = pending.popleft()
        if url in seen:
            continue
        seen.add(url)
        parsed = urlsplit(url)
        if parsed.netloc != urlsplit(BASE).netloc:
            # Only externally declared font CSS is a runtime dependency here.
            if parsed.netloc in {"fonts.googleapis.com", "fonts.gstatic.com"}:
                externals.add(url)
            continue
        path = unquote(parsed.path).lstrip("/") or "index.html"
        if ".." in Path(path).parts:
            raise RuntimeError(f"Unsafe path in referenced asset: {path}")
        target = ROOT / path
        print(f"Fetching {url}", flush=True)
        request = Request(url, headers={"User-Agent": "AlmoRael-PublicBuildArchive/1.0"})
        with urlopen(request, timeout=120) as response:
            content = response.read()
            content_type = response.headers.get("Content-Type", "")
            final_url = response.url
        if path != "index.html" and "text/html" in content_type:
            raise RuntimeError(f"Asset unexpectedly returned HTML: {url}")
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(content)
        files.append({
            "path": path,
            "url": url,
            "final_url": final_url,
            "bytes": len(content),
            "sha256": sha256(content).hexdigest(),
            "content_type": content_type,
        })
        print(f"{path}: {len(content)} bytes", flush=True)
        if target.suffix.lower() in TEXT_SUFFIXES:
            text = content.decode("utf-8")
            pending.extend(sorted(references(text, url) - seen))

    manifest = {
        "source": BASE,
        "captured_at": datetime.now(timezone.utc).isoformat(),
        "archive_type": "Unmodified public production responses, not unpublished development source",
        "files": sorted(files, key=lambda entry: entry["path"]),
        "file_count": len(files),
        "total_bytes": sum(entry["bytes"] for entry in files),
        "external_font_dependencies": sorted(externals),
    }
    (ROOT / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    for entry in files:
        assert sha256((ROOT / entry["path"]).read_bytes()).hexdigest() == entry["sha256"]
    print(json.dumps({"file_count": manifest["file_count"], "total_bytes": manifest["total_bytes"], "external_fonts": sorted(externals)}), flush=True)


if __name__ == "__main__":
    capture()
