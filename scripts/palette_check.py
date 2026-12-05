"""Palette check for src/css/tokens.css (docs/VIEWS-0.2.md §1.1, issue #16).

    python scripts/palette_check.py [path/to/tokens.css]

Parses the tokens of the dark and light themes and checks, per theme:
- --fg, --muted, --accent at least 4.5:1 on --bg, --surface, each nebula colour
  over --bg, and --star at (--star-alpha x (1 - veil)) over --bg;
- --accent-fg at least 4.5:1 on --accent;
- each status at least 3:1 on --bg and --surface (dark --st-na: --st-na-hatch);
- minimum Euclidean distance >= 0.2 between any two statuses in linear RGB, in
  normal vision and under Machado 2009 severity 1.0 protanopia, deuteranopia
  and tritanopia.

Prints a table; exits 1 on any failure. Standard library only.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_TOKENS = ROOT / "src" / "css" / "tokens.css"

MIN_TEXT = 4.5
MIN_GRAPHIC = 3.0
MIN_DISTANCE = 0.2

STATUSES = ["st-measured", "st-bulk", "st-compound", "st-unmeasured", "st-na"]

# Machado, Oliveira & Fernandes (2009), severity 1.0, applied to linear RGB.
MACHADO = {
    "protanopia": [
        [0.152286, 1.052583, -0.204868],
        [0.114503, 0.786281, 0.099216],
        [-0.003882, -0.048116, 1.051998],
    ],
    "deuteranopia": [
        [0.367322, 0.860646, -0.227968],
        [0.280085, 0.672501, 0.047413],
        [-0.011820, 0.042940, 0.968881],
    ],
    "tritanopia": [
        [1.255528, -0.076749, -0.178779],
        [-0.078411, 0.930809, 0.147602],
        [0.004733, 0.691367, 0.303900],
    ],
}

SELECTOR_DARK = {":root", '[data-theme="dark"]'}
SELECTOR_LIGHT = {'[data-theme="light"]'}
SELECTOR_LIGHT_FALLBACK = {":root:not([data-theme])"}

BLOCK = re.compile(r"([^{}]+)\{([^{}]*)\}")
DECL = re.compile(r"(--[\w-]+)\s*:\s*([^;]+);")
VAR = re.compile(r"var\(\s*(--[\w-]+)\s*\)")


def parse_tokens(text):
    """Return {"dark": {...}, "light": {...}, "light_fallback": {...}} of raw token values."""
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    out = {"dark": {}, "light": {}, "light_fallback": {}}
    for selectors, body in BLOCK.findall(text):
        sels = {s.strip() for s in selectors.split(",")}
        if sels & SELECTOR_DARK:
            key = "dark"
        elif sels & SELECTOR_LIGHT:
            key = "light"
        elif sels & SELECTOR_LIGHT_FALLBACK:
            key = "light_fallback"
        else:
            continue
        for name, value in DECL.findall(body):
            out[key][name] = value.strip()
    return out


def resolve(tokens, name, depth=0):
    """Value of a token with var() references followed."""
    if name not in tokens:
        raise KeyError(f"missing token {name}")
    value = tokens[name]
    m = VAR.fullmatch(value)
    if m and depth < 10:
        return resolve(tokens, m.group(1), depth + 1)
    return value


def parse_color(value):
    """Return (r, g, b, a) with r, g, b in 0..255 and a in 0..1."""
    v = value.strip().lower()
    if v.startswith("#"):
        h = v[1:]
        if len(h) == 3:
            h = "".join(c * 2 for c in h)
        if len(h) != 6:
            raise ValueError(f"bad hex colour {value}")
        return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), 1.0)
    m = re.fullmatch(r"rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)", v)
    if m:
        r, g, b = (float(m.group(i)) for i in (1, 2, 3))
        a = float(m.group(4)) if m.group(4) is not None else 1.0
        return (r, g, b, a)
    raise ValueError(f"unsupported colour {value}")


def parse_number(value):
    """A plain number or a percentage: '.7' -> 0.7, '88%' -> 0.88."""
    v = value.strip()
    if v.endswith("%"):
        return float(v[:-1]) / 100.0
    return float(v)


def composite(fg, bg):
    """Source-over of an rgba colour onto an opaque rgb colour, in sRGB."""
    r, g, b, a = fg
    br, bg_, bb = bg[0], bg[1], bg[2]
    return (a * r + (1 - a) * br, a * g + (1 - a) * bg_, a * b + (1 - a) * bb)


def srgb_to_linear(c):
    c = c / 255.0
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def rel_luminance(rgb):
    r, g, b = (srgb_to_linear(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(c1, c2):
    l1, l2 = rel_luminance(c1), rel_luminance(c2)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def to_linear_unit(rgb):
    return [srgb_to_linear(c) for c in rgb]


def simulate(linear, matrix):
    """Apply a 3x3 matrix to linear RGB in 0..1, clamped to the gamut."""
    out = []
    for row in matrix:
        v = row[0] * linear[0] + row[1] * linear[1] + row[2] * linear[2]
        out.append(min(1.0, max(0.0, v)))
    return out


def distance(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5


def min_pair_distance(linear_colours):
    names = list(linear_colours)
    best = None
    for i in range(len(names)):
        for j in range(i + 1, len(names)):
            d = distance(linear_colours[names[i]], linear_colours[names[j]])
            if best is None or d < best[0]:
                best = (d, names[i], names[j])
    return best


def check_theme(tokens):
    """Return (rows, failures). rows: (label, value, threshold, ok) tuples."""
    rows, failures = [], []

    def rec(label, value, threshold, ok):
        rows.append((label, value, threshold, ok))
        if not ok:
            failures.append(label)

    def get(name):
        return parse_color(resolve(tokens, name))

    bg = get("--bg")[:3]
    surface = get("--surface")[:3]
    accent = get("--accent")

    for text in ("--fg", "--muted", "--accent"):
        fg = get(text)
        for bgname, bgc in (("--bg", bg), ("--surface", surface)):
            ratio = contrast(fg[:3], bgc)
            rec(f"{text} on {bgname}", f"{ratio:.2f}:1", f">= {MIN_TEXT}", ratio >= MIN_TEXT)

    for nebula in ("--nebula-a", "--nebula-b"):
        comp = composite(get(nebula), bg)
        for text in ("--fg", "--muted", "--accent"):
            ratio = contrast(get(text)[:3], comp)
            rec(f"{text} on {nebula}", f"{ratio:.2f}:1", f">= {MIN_TEXT}", ratio >= MIN_TEXT)

    star = get("--star")
    star_alpha = parse_number(resolve(tokens, "--star-alpha"))
    veil = parse_number(resolve(tokens, "--veil"))
    star_comp = composite((star[0], star[1], star[2], star_alpha * (1 - veil)), bg)
    for text in ("--fg", "--muted", "--accent"):
        ratio = contrast(get(text)[:3], star_comp)
        rec(f"{text} on star layer", f"{ratio:.2f}:1", f">= {MIN_TEXT}", ratio >= MIN_TEXT)

    accent_fg = get("--accent-fg")[:3]
    ratio = contrast(accent_fg, accent[:3])
    rec("--accent-fg on --accent", f"{ratio:.2f}:1", f">= {MIN_TEXT}", ratio >= MIN_TEXT)

    for st in STATUSES:
        # Dark --st-na is hatched: its hatch colour carries the 3:1 check.
        if st == "st-na" and tokens["_theme"] == "dark":
            subject, label = get("--st-na-hatch"), "--st-na-hatch"
        else:
            subject, label = get(f"--{st}"), f"--{st}"
        for bgname, bgc in (("--bg", bg), ("--surface", surface)):
            ratio = contrast(subject[:3], bgc)
            rec(f"{label} on {bgname}", f"{ratio:.2f}:1", f">= {MIN_GRAPHIC}", ratio >= MIN_GRAPHIC)

    lin = {st: to_linear_unit(get(f"--{st}")[:3]) for st in STATUSES}
    d, a, b = min_pair_distance(lin)
    rec("statuses, normal vision", f"{d:.3f} ({a}/{b})", f">= {MIN_DISTANCE}", d >= MIN_DISTANCE)
    for name, matrix in MACHADO.items():
        sim = {st: simulate(lin[st], matrix) for st in STATUSES}
        d, a, b = min_pair_distance(sim)
        rec(f"statuses, {name}", f"{d:.3f} ({a}/{b})", f">= {MIN_DISTANCE}", d >= MIN_DISTANCE)
    return rows, failures


def check_fallback(parsed):
    """The no-data-theme fallback must equal the light tokens."""
    light = parsed["light"]
    fallback = parsed["light_fallback"]
    diff = [k for k in light if fallback.get(k) != light[k]]
    missing = [k for k in light if k not in fallback]
    return diff + [f"{k} (missing)" for k in missing if k not in diff]


def format_table(results):
    lines = []
    for theme, rows in results:
        lines.append(f"== {theme} ==")
        w = max(len(r[0]) for r in rows) if rows else 10
        for label, value, threshold, ok in rows:
            lines.append(f"  {label.ljust(w)}  {value:<24} {threshold:<10} {'PASS' if ok else 'FAIL'}")
    return "\n".join(lines)


def run(path):
    parsed = parse_tokens(Path(path).read_text(encoding="utf-8"))
    results, failures = [], []
    for theme in ("dark", "light"):
        tokens = dict(parsed[theme])
        tokens["_theme"] = theme
        rows, fails = check_theme(tokens)
        results.append((theme, rows))
        failures += [f"{theme}: {f}" for f in fails]
    fb = check_fallback(parsed)
    results.append(("fallback (no data-theme, prefers-color-scheme: light)", [
        ("light tokens equal", "yes" if not fb else "no: " + ", ".join(fb), "", not fb)]))
    if fb:
        failures.append(f"fallback differs from light tokens: {', '.join(fb)}")
    return results, failures


def main(argv):
    path = argv[0] if argv else DEFAULT_TOKENS
    results, failures = run(path)
    print(format_table(results))
    if failures:
        print(f"\npalette: {len(failures)} check(s) failed", file=sys.stderr)
        for f in failures:
            print(f"  FAIL {f}", file=sys.stderr)
        return 1
    print("\npalette: ok")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
