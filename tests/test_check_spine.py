import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import check_spine  # noqa: E402


def fixture(extra_rank="DS01", site_class="DS01"):
    return {
        "tables": {
            "census": [{"class_id": "DS01"}],
            "census_ranking": [{"class_id": extra_rank}],
            "exchange": [{"class": "ZZ99"}],
        },
        "sites": {"sites": [{"id": "s", "classes": [site_class]}]},
    }


class Spine(unittest.TestCase):
    def test_fixture_ok(self):
        self.assertEqual(check_spine.check(fixture()), [])

    def test_unknown_in_table_fails(self):
        self.assertEqual([c for _, c in check_spine.check(fixture(extra_rank="XX01"))], ["XX01"])

    def test_unknown_in_sites_fails(self):
        self.assertEqual([c for _, c in check_spine.check(fixture(site_class="XX02"))], ["XX02"])

    def test_real_data_passes(self):
        data = check_spine.load_data_js(ROOT / "src/data/data.js")
        self.assertEqual(check_spine.check(data), [])
        self.assertEqual(check_spine.main([]), 0)


if __name__ == "__main__":
    unittest.main()
