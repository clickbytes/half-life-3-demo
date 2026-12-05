"""Rules of docs/VIEWS-0.2.md 4.1 for data/clocks.csv and its export into data.js."""
import csv
import io
import json
import shutil
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import build_data  # noqa: E402


def rows(path):
    lines = [l for l in path.read_text(encoding="utf-8").splitlines() if not l.startswith("#")]
    return list(csv.DictReader(io.StringIO("\n".join(lines))))


CLOCKS = rows(ROOT / "data" / "clocks.csv")
EXPORT = json.loads((ROOT / "src" / "data" / "data.js").read_text(encoding="utf-8")
                    .split("window.HL3_DATA = ", 1)[1].rstrip().rstrip(";"))


class Clocks(unittest.TestCase):
    def test_one_row_per_method(self):
        names = [r["method"] for r in CLOCKS]
        self.assertEqual(len(names), len(set(names)))

    def test_columns_used_by_the_view(self):
        need = {"method", "half_life", "half_life_unit", "half_life_uncertainty", "half_life_source", "window_from",
                "window_to", "window_unit", "window_source", "material", "cannot_see", "source", "reading_level",
                "status", "notes"}
        self.assertTrue(need <= set(CLOCKS[0]))

    def test_filled_windows_have_a_unit_and_a_source(self):
        for r in CLOCKS:
            if r["window_from"] or r["window_to"]:
                self.assertTrue(r["window_unit"], r["method"])
                self.assertTrue(r["window_source"], r["method"])

    def test_c14_conventions_in_data(self):
        c = next(r for r in CLOCKS if r["method"] == "14C")
        self.assertEqual((c["half_life"], c["half_life_uncertainty"]), ("5700", "30"))
        self.assertIn("The page uses 5730", c["notes"])
        self.assertIn("5568", c["notes"])
        self.assertEqual(c["window_to"], "55000")


class Export(unittest.TestCase):
    def test_clocks_exported_with_provenance(self):
        self.assertEqual([r["method"] for r in EXPORT["tables"]["clocks"]], [r["method"] for r in CLOCKS])
        p = next(p for p in EXPORT["provenance"] if p["table"] == "clocks")
        self.assertEqual((p["repo"], p["tag"], p["path"]), ("clickbytes/half-life-3-demo", "local", "data/clocks.csv"))
        self.assertEqual(len(p["sha256"]), 64)

    def test_unrendered_table_is_not_exported(self):
        self.assertNotIn("clocks_pending", EXPORT["tables"])

    def test_export_is_current(self):
        self.assertEqual(build_data.OUT.read_text(encoding="utf-8"), build_data.render())


@unittest.skipUnless(shutil.which("node"), "node not available")
class View(unittest.TestCase):
    """Run src/js/windows.js in node against the real table (rules 2 and 3)."""

    def run_js(self, body):
        prog = """
global.window = global; window.HL3 = { t: function (k, v) { return v && v.to ? k + ':' + v.to : k; }, th: function (k) { return k; },
  h: function () {}, i18n: { lang: function () { return 'en'; } } };
window.addEventListener = function () {}; window.HL3_DATA = {tables: {clocks: %s}};
require(%s);
var W = window.HL3.windows, rows = window.HL3_DATA.tables.clocks;
function by(m) { return rows.filter(function (r) { return r.method === m; })[0]; }
%s
""" % (json.dumps(EXPORT["tables"]["clocks"]), json.dumps(str(ROOT / "src" / "js" / "windows.js")), body)
        out = subprocess.run(["node", "-"], input=prog, capture_output=True, text=True, timeout=60)
        self.assertEqual(out.returncode, 0, out.stderr)
        return out.stdout.strip()

    def test_window_kinds(self):
        out = json.loads(self.run_js(
            "var k = {}; rows.forEach(function (r) { var w = W.parseWindow(r); k[r.method] = [w.kind, w.lo, w.hi]; });"
            "console.log(JSON.stringify(k));"))
        for r in CLOCKS:
            both = r["window_from"] and r["window_to"]
            kind = out[r["method"]][0]
            if "qualitative" in r["window_unit"]:
                self.assertEqual(kind, "qual", r["method"])
            elif both:
                self.assertEqual(kind, "bar", r["method"])
            else:
                self.assertNotEqual(kind, "bar", r["method"])   # a bar needs both ends read
        self.assertAlmostEqual(out["10Be"][1], 300)
        self.assertAlmostEqual(out["26Al/10Be burial"][1] / 1e5, 1)
        self.assertAlmostEqual(out["26Al/10Be burial"][2] / 5e6, 1)

    def test_c14_text_alternative_has_three_values(self):
        out = self.run_js("console.log(JSON.stringify({c: W.halfLifeTexts(by('14C')), u: W.halfLifeTexts(by('7Be'))}));")
        got = json.loads(out)
        text = " | ".join(got["c"])
        for value in ("5,730", "5,700", "30", "5,568"):
            self.assertIn(value, text)
        self.assertEqual(len(got["c"]), 3)
        self.assertIn("5,730", got["c"][0])          # the shown value comes first
        self.assertEqual(got["u"], ["53.22 \u00b1 0.06 d"])


if __name__ == "__main__":
    unittest.main()
