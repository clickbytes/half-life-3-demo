"""CI gate G4: texts never say that life was found.

    python scripts/check_texts.py

Loads src/js/texts.js (the part after `window.HL3_TEXTS =`, without the
trailing `;`), parses it as JSON and checks every value under "pl" and "en"
against the banned phrases below (case-insensitive). "biosignature" is
allowed only when the same value also contains "chemistry can" or
"chemia też". Exits 1 on any hit, 0 otherwise.
Only the standard library is used.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEXTS = ROOT / "src" / "js" / "texts.js"
PREFIX = "window.HL3_TEXTS ="
LANGS = ("pl", "en")
BANNED = (
    "life was detected",
    "life has been detected",
    "life is detected",
    "detected life",
    "found life",
    "evidence of life",
    "znaleźli życie",
    "wykryto życie",
    "biosignature",
)
BIOSIGNATURE_EXCEPTIONS = ("chemistry can", "chemia też")


def load_texts(path=TEXTS):
    """Return the parsed HL3_TEXTS object from a texts.js file."""
    source = Path(path).read_text(encoding="utf-8")
    start = source.find(PREFIX)
    if start < 0:
        raise ValueError(f"{path}: no '{PREFIX}' assignment found")
    body = source[start + len(PREFIX):].strip()
    if body.endswith(";"):
        body = body[:-1].rstrip()
    # texts.js is JavaScript: its two top-level keys may be bare identifiers (pl, en).
    body = re.sub(r'(^|[{,]\s*)(pl|en)\s*:', r'\1"\2":', body, count=2, flags=re.M)
    return json.loads(body)


def check_texts(data):
    """Check a dict shaped like HL3_TEXTS.

    Returns (hits, checked): hits is a list of (lang, key, phrase) tuples,
    checked is the number of keys examined across all languages.
    """
    hits = []
    checked = 0
    for lang in LANGS:
        values = data.get(lang, {})
        for key, value in values.items():
            checked += 1
            text = str(value).lower()
            for phrase in BANNED:
                if phrase not in text:
                    continue
                # a negated statement ("no life was detected", "undetected life") is not a claim
                negated = r"\b(no|not|without|un)\s*" + re.escape(phrase)
                if phrase.startswith(("life", "detected")) and not re.search(
                        r"(?<!\bno )(?<!\bnot )(?<!\bwithout )(?<!\bun)" + re.escape(phrase), text):
                    continue
                if re.search(negated, text) and not re.sub(negated, "", text).count(phrase):
                    continue
                if phrase == "biosignature" and any(
                    exc in text for exc in BIOSIGNATURE_EXCEPTIONS
                ):
                    continue
                hits.append((lang, key, phrase))
    return hits, checked


def main():
    try:
        data = load_texts()
    except (OSError, ValueError) as err:
        print(f"texts: cannot parse {TEXTS.name}: {err}")
        return 1
    hits, checked = check_texts(data)
    if hits:
        for lang, key, phrase in hits:
            print(f"{lang} {key}: {phrase}")
        return 1
    print(f"texts: ok ({checked} keys checked)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
