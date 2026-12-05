"""Spine check: every class_id referenced outside the census must resolve to a census row.

    python scripts/check_spine.py [path/to/data.js] [path/to/sites.json]

Collected: every census `duplicate_of`, any `class_id` field in tables other than census, and sites[].classes
(from data.js and from sites.json). Standard library only.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def load_data_js(path):
    s = Path(path).read_text(encoding="utf-8")
    return json.loads(s[s.index("{"):s.rindex("}") + 1])


def collect(data, sites_json=None):
    """Return (census_ids, refs) where refs is a list of (where, class_id)."""
    census = {r["class_id"] for r in data["tables"].get("census", [])}
    refs = []
    for i, r in enumerate(data["tables"].get("census", [])):
        if r.get("duplicate_of"):
            refs.append((f"tables.census[{i}].duplicate_of", r["duplicate_of"]))
    for name, rows in data["tables"].items():
        if name == "census" or not isinstance(rows, list):
            continue
        for i, r in enumerate(rows):
            if isinstance(r, dict) and r.get("class_id"):
                refs.append((f"tables.{name}[{i}]", r["class_id"]))
    for src, sites in (("data.sites", data.get("sites")), ("sites.json", sites_json)):
        for s in (sites or {}).get("sites", []):
            for c in s.get("classes", []) or []:
                refs.append((f"{src}:{s.get('id', '?')}", c))
    return census, refs


def check(data, sites_json=None):
    census, refs = collect(data, sites_json)
    bad = [(w, c) for w, c in refs if c not in census]
    # every census row needs a unique, non-empty id, or its card (#card=<id>) cannot open
    seen = set()
    for i, r in enumerate(data["tables"].get("census", [])):
        cid = r.get("class_id")
        if not cid:
            bad.append((f"tables.census[{i}]", "<empty class_id>"))
        elif cid in seen:
            bad.append((f"tables.census[{i}]", f"{cid} (duplicate class_id)"))
        seen.add(cid)
    return bad


def main(argv):
    data_path = argv[0] if argv else ROOT / "src" / "data" / "data.js"
    sites_path = argv[1] if len(argv) > 1 else ROOT / "src" / "data" / "sites.json"
    sites = json.loads(Path(sites_path).read_text(encoding="utf-8")) if Path(sites_path).exists() else None
    bad = check(load_data_js(data_path), sites)
    for w, c in bad:
        print(f"unknown class_id {c} at {w}", file=sys.stderr)
    if bad:
        print(f"spine: {len(bad)} unknown class_id reference(s)", file=sys.stderr)
        return 1
    print("spine: ok")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
