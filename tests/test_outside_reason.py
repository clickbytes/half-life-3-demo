"""The outside-the-97 partition (VIEWS-0.2 section 2.1), run on the real model.js under node."""
import json
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
JS = r"""
global.window = { };
require(process.argv[1]);
global.document = { documentElement: {} };
require(process.argv[2]);
const m = window.HL3.model;
console.log(JSON.stringify({
  nature: m.nature.length, outside: m.outside.length, rows: m.census.length,
  counts: m.reasonCounts,
  reasons: m.census.map(r => [r.class_id, m.outsideReason(r)]),
}));
"""


@unittest.skipUnless(shutil.which("node"), "node not installed")
class OutsideReason(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        out = subprocess.run(
            ["node", "-e", JS, str(ROOT / "src/data/data.js"), str(ROOT / "src/js/model.js")],
            capture_output=True, text=True, check=True).stdout
        cls.r = json.loads(out)

    def test_partition_9_4_9_16_5(self):
        c = self.r["counts"]
        self.assertEqual(
            [c[k] for k in ("none-known", "duplicate", "laboratory", "dispersed", "other")], [9, 4, 9, 16, 5])

    def test_97_plus_43(self):
        self.assertEqual((self.r["nature"], self.r["outside"]), (97, 43))
        self.assertEqual(sum(self.r["counts"].values()), self.r["rows"] - self.r["nature"])

    def test_reason_null_exactly_for_spine(self):
        self.assertEqual(sum(1 for _, k in self.r["reasons"] if k is None), self.r["nature"])


if __name__ == "__main__":
    unittest.main()
