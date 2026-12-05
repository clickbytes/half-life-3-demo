"""Compile the site into one HTML file.

    python scripts/build.py             dist/index.html: local CSS, JS and data inlined; libraries
                                         stay as pinned CDN <script> tags with integrity hashes
    python scripts/build.py --offline   also dist/half-life-3-demo-offline.html: the libraries and
                                         the world map are inlined too, so the one file works
                                         without a network
Libraries are fetched once into .cache/ and checked against the sha384 recorded in CDN below.
Only the standard library is used.
"""
import base64
import hashlib
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
DIST = ROOT / "dist"
CACHE = ROOT / ".cache"
# Pinned libraries (see docs/STACK.md). Hashes are filled by `--pin`.
CDN = {
    "d3": "https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js",
    "topojson": "https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js",
    "three": "https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js",
    "orbit": "https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js",
    "world": "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json",
}
PINS = ROOT / "scripts" / "pins.txt"
# Licence notices prepended to each library inlined by --offline: (name, version, licence).
NOTICES = {
    "d3": ("D3", "7.9.0", "ISC"),
    "topojson": ("topojson-client", "3.1.0", "ISC"),
    "three": ("three.js", "0.147.0", "MIT"),
    "orbit": ("three.js OrbitControls", "0.147.0", "MIT"),
}
WORLD_NOTICE = "/*! world-atlas 2.0.2 — ISC; Natural Earth data — public domain */"


def notice(name):
    lib, version, licence = NOTICES[name]
    return "/*! %s %s — %s — %s */\n" % (lib, version, licence, CDN[name])


def get(url):
    CACHE.mkdir(exist_ok=True)
    f = CACHE / hashlib.sha256(url.encode()).hexdigest()[:16]
    if not f.exists():
        with urllib.request.urlopen(url, timeout=120) as r:
            f.write_bytes(r.read())
    return f.read_bytes()


def sri(raw):
    return "sha384-" + base64.b64encode(hashlib.sha384(raw).digest()).decode()


def pins():
    if not PINS.exists():
        return {}
    return dict(line.split(" ", 1) for line in PINS.read_text().split("\n") if line.strip())


def inline_local(html):
    def css(m):
        return "<style>\n" + (SRC / m.group(1)).read_text(encoding="utf-8") + "\n</style>"

    def js(m):
        code = (SRC / m.group(1)).read_text(encoding="utf-8").replace("</script", "<\\/script")
        return "<script>\n" + code + "\n</script>"
    html = re.sub(r'<link rel="stylesheet" href="((?!https?:)[^"]+)">', css, html)
    html = re.sub(r'<script src="((?!https?:)[^"]+)"></script>', js, html)
    return html


def cdn_tags(html, offline, pinned):
    def repl(m):
        name = m.group(1)
        url = CDN[name]
        if name == "world":
            return m.group(0)
        if offline:
            code = get(url).decode("utf-8").replace("</script", "<\\/script")
            return "<script>%s/* %s */\n%s\n</script>" % (notice(name), url, code)
        integrity = pinned.get(url)
        attr = ' integrity="%s" crossorigin="anonymous"' % integrity if integrity else ""
        return '<script src="%s"%s></script>' % (url, attr)
    html = re.sub(r'<script data-cdn="(\w+)"[^>]*></script>', repl, html)
    world = get(CDN["world"]).decode("utf-8") if offline else ""
    marker = "<!--WORLD-->"
    if offline:
        html = html.replace(marker, "<script>%s\nwindow.HL3_WORLD = %s;</script>" % (WORLD_NOTICE, world))
    else:
        html = html.replace(marker, '<script>window.HL3_WORLD_URL = "%s";</script>' % CDN["world"])
    return html


def main(argv):
    if "--pin" in argv:
        PINS.write_text("".join("%s %s\n" % (u, sri(get(u))) for u in CDN.values()))
        print("wrote scripts/pins.txt")
        return 0
    pinned = pins()
    for url, want in pinned.items():
        if sri(get(url)) != want:
            sys.exit("integrity mismatch for %s" % url)
    DIST.mkdir(exist_ok=True)
    html = inline_local((SRC / "index.html").read_text(encoding="utf-8"))
    (DIST / "index.html").write_text(cdn_tags(html, False, pinned), encoding="utf-8")
    print("wrote dist/index.html")
    if "--offline" in argv:
        (DIST / "half-life-3-demo-offline.html").write_text(cdn_tags(html, True, pinned), encoding="utf-8")
        print("wrote dist/half-life-3-demo-offline.html")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
