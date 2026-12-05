"""Tests for scripts/check_texts.py.

    python -m unittest discover -s tests
"""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))

from check_texts import check_texts  # noqa: E402


class CheckTextsTest(unittest.TestCase):
    def test_banned_phrase_fails(self):
        data = {"pl": {"ok": "Zegar węgla."}, "en": {"bad": "We found life here."}}
        hits, checked = check_texts(data)
        self.assertEqual(hits, [("en", "bad", "found life")])
        self.assertEqual(checked, 2)

    def test_clean_text_passes(self):
        data = {"pl": {"ok": "Zegar węgla."}, "en": {"ok": "The clock in every atom."}}
        hits, checked = check_texts(data)
        self.assertEqual(hits, [])
        self.assertEqual(checked, 2)

    def test_biosignature_allowed_with_exception(self):
        data = {"en": {"a": "A biosignature? Chemistry can mimic it."}}
        hits, _ = check_texts(data)
        self.assertEqual(hits, [])

    def test_biosignature_without_exception_fails(self):
        data = {"en": {"a": "A biosignature was seen."}}
        hits, _ = check_texts(data)
        self.assertEqual(hits, [("en", "a", "biosignature")])


class NegativeLabelsTest(unittest.TestCase):
    def test_no_life_detected_is_allowed(self):
        hits, _ = check_texts({"en": {"a": "No life detected, at a stated limit."}})
        self.assertEqual(hits, [])

    def test_no_life_was_detected_is_allowed(self):
        hits, _ = check_texts({"en": {"a": "It doubles if no life was detected at a stated limit."}})
        self.assertEqual(hits, [])

    def test_life_was_detected_is_banned(self):
        hits, _ = check_texts({"en": {"a": "Life was detected in the brine."}})
        self.assertEqual(hits, [("en", "a", "life was detected")])


if __name__ == "__main__":
    unittest.main()
