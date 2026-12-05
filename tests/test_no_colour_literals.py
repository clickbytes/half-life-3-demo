"""docs/VIEWS-0.2.md 1.2: style.css and src/js/*.js hold no colour literals; only tokens.css does."""
import re
import unittest
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent / "src"
LITERAL = re.compile(r"#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(")


def strip_comments(text):
    return re.sub(r"/\*.*?\*/", "", text, flags=re.S)


class NoColourLiterals(unittest.TestCase):
    def test_files_use_tokens_only(self):
        files = [SRC / "css" / "style.css"] + sorted((SRC / "js").glob("*.js"))
        bad = []
        for f in files:
            for n, line in enumerate(strip_comments(f.read_text(encoding="utf-8")).splitlines(), 1):
                # JS ids such as '#clock' or '#cand-grid' are selectors, not colours: require a hex-only token.
                for m in LITERAL.finditer(line):
                    # In JS, '#id' selectors are not colours: only a quoted string that is a bare hex counts.
                    if m.group(0).startswith("#") and f.suffix == ".js" and not re.search(r"""['"`]#[0-9a-fA-F]{3,8}['"`]""", line):
                        continue
                    bad.append("%s:%d %s" % (f.name, n, m.group(0)))
        self.assertEqual(bad, [], "colour literals found")

    def test_detector_catches_literals(self):
        for s in ("color: #fff;", "x: rgba(0,0,0,.5)", "fill: hsl(1 2% 3%)"):
            self.assertTrue(LITERAL.search(s))

    def test_tokens_css_has_them(self):
        self.assertTrue(LITERAL.search((SRC / "css" / "tokens.css").read_text(encoding="utf-8")))


if __name__ == "__main__":
    unittest.main()
