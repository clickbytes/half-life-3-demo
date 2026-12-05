import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import palette_check  # noqa: E402

TOKENS = ROOT / "src" / "css" / "tokens.css"


class PaletteCheck(unittest.TestCase):
    def _write(self, text):
        d = tempfile.TemporaryDirectory()
        self.addCleanup(d.cleanup)
        p = Path(d.name) / "tokens.css"
        p.write_text(text, encoding="utf-8")
        return p

    def test_passing_fixture_real_tokens(self):
        # The shipped tokens pass in both themes and the fallback.
        results, failures = palette_check.run(TOKENS)
        self.assertEqual(failures, [])
        self.assertEqual(palette_check.main([str(TOKENS)]), 0)

    def test_failing_fixture_broken_token(self):
        # Dark text made almost the same as the background: contrast far below 4.5:1.
        text = TOKENS.read_text(encoding="utf-8").replace("--fg: #e8ecf8;", "--fg: #0d1222;", 1)
        path = self._write(text)
        results, failures = palette_check.run(path)
        self.assertTrue(any("dark: --fg on --bg" in f for f in failures), failures)
        self.assertEqual(palette_check.main([str(path)]), 1)

    def test_colour_blind_distance_fixture_fails(self):
        # Light measured and compound made the same colour: distance 0 in every vision model.
        text = TOKENS.read_text(encoding="utf-8").replace("--st-compound: #d67411;", "--st-compound: #101543;", 1)
        path = self._write(text)
        _, failures = palette_check.run(path)
        self.assertTrue(any("light: statuses, normal vision" in f for f in failures), failures)


if __name__ == "__main__":
    unittest.main()
