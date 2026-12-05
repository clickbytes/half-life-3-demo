import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
import build_data  # noqa: E402

HEAD = "name,value,status,reading_level\n"


def check(content):
    with tempfile.TemporaryDirectory() as d:
        (Path(d) / "t.csv").write_text(content, encoding="utf-8")
        return build_data.validate_local(d)


class G1(unittest.TestCase):
    def test_empty_dir_passes(self):
        with tempfile.TemporaryDirectory() as d:
            self.assertEqual(build_data.validate_local(d), [])

    def test_clean_table_passes(self):
        self.assertEqual(check(HEAD + "a,1,read,full-text\nb,2,read,abstract\n"), [])

    def test_approximate_row_fails(self):
        errs = check(HEAD + "a,1,read,full-text\nb,2,approximate,abstract\n")
        self.assertEqual(len(errs), 1)
        self.assertIn("G1", errs[0])

    def test_unrendered_table_may_hold_approximate(self):
        self.assertEqual(check("# rendered: false\n" + HEAD + "b,2,unverified,bibliographic\n"), [])

    def test_missing_column_fails(self):
        self.assertTrue(check("name,value,status\na,1,read\n"))

    def test_bad_values_fail(self):
        self.assertTrue(check(HEAD + "a,1,recalled,full-text\n"))
        self.assertTrue(check(HEAD + "a,1,read,guess\n"))
        self.assertTrue(check("# rendered: false\n" + HEAD + "a,1,recalled,full-text\n"))

    def test_repo_data_is_clean(self):
        self.assertEqual(build_data.validate_local(), [])


if __name__ == "__main__":
    unittest.main()
