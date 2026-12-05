"""Every CSS custom property the page uses is defined (tokens.css or style.css)."""
import re
import unittest
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent / "src"


def defined():
    names = set()
    for p in (SRC / "css").glob("*.css"):
        names |= set(re.findall(r"(--[a-z0-9-]+)\s*:", p.read_text(encoding="utf-8")))
    return names


def used():
    out = {}
    files = list((SRC / "css").glob("*.css")) + list((SRC / "js").glob("*.js")) + [SRC / "index.html"]
    for p in files:
        for name in re.findall(r"var\(\s*(--[a-z0-9-]+)", p.read_text(encoding="utf-8")):
            out.setdefault(name, p.name)
        for name in re.findall(r"cssVar\(\s*['\"](--[a-z0-9-]+)", p.read_text(encoding="utf-8")):
            out.setdefault(name, p.name)
    return out


class CssVars(unittest.TestCase):
    def test_every_used_variable_is_defined(self):
        d = defined()
        missing = {n: f for n, f in used().items() if n not in d}
        self.assertEqual(missing, {}, "undefined CSS variables: %s" % missing)


if __name__ == "__main__":
    unittest.main()
