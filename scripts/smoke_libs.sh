#!/usr/bin/env bash
# Load tests/library-smoke.html in headless Chromium and fail unless every library check passed.
set -euo pipefail

cd "$(dirname "$0")/.."

if command -v chromium >/dev/null 2>&1; then
  BROWSER=chromium
elif command -v google-chrome >/dev/null 2>&1; then
  BROWSER=google-chrome
else
  echo "smoke_libs: neither chromium nor google-chrome found" >&2
  exit 1
fi

PAGE="file://$PWD/tests/library-smoke.html"
DOM=$("$BROWSER" --headless=new --no-sandbox --disable-gpu --virtual-time-budget=15000 --dump-dom "$PAGE")

RESULT=$(printf '%s' "$DOM" | python3 -c '
import html, re, sys
dom = sys.stdin.read()
m = re.search(r"<pre id=\"result\">(.*?)</pre>", dom, re.S)
if not m:
    sys.exit("smoke_libs: <pre id=\"result\"> not found in DOM")
print(html.unescape(m.group(1)))
')

echo "$RESULT"

printf '%s' "$RESULT" | python3 -c '
import json, sys
data = json.load(sys.stdin)
sys.exit(0 if data.get("ok") is True else 1)
'
