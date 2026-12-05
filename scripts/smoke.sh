#!/usr/bin/env bash
# Headless browser smoke test: build dist, load it, click the first grid cell and the first
# map site, fail on any page error. Usage: scripts/smoke.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
python3 scripts/build.py

BROWSER=""
for b in chromium chromium-browser google-chrome google-chrome-stable; do
  if command -v "$b" >/dev/null 2>&1; then BROWSER="$b"; break; fi
done
[ -n "$BROWSER" ] || { echo "smoke: no chromium or google-chrome found" >&2; exit 1; }

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
python3 - "$ROOT/dist/index.html" "$TMP/index.html" <<'PY'
import sys
html = open(sys.argv[1], encoding="utf-8").read()
probe = r"""
<pre id="smoke" hidden></pre>
<script>
(function () {
  var errors = [], steps = {};
  window.addEventListener('error', function (e) { errors.push('onerror: ' + e.message); });
  window.addEventListener('unhandledrejection', function (e) { errors.push('rejection: ' + e.reason); });
  var ce = console.error;
  console.error = function () { errors.push('console.error: ' + [].slice.call(arguments).join(' ')); ce.apply(console, arguments); };
  function done() {
    document.getElementById('smoke').textContent = JSON.stringify({ errors: errors, steps: steps });
  }
  window.addEventListener('load', function () {
    setTimeout(function () {
      try {
        var cell = document.querySelector('#cand-grid .cell:not([disabled])');
        steps.cell = !!cell;
        if (cell) cell.click();
        steps.cellSelected = !!document.querySelector('#cand-grid .cell.sel');
        var site = document.querySelector('#site-list button');
        steps.site = !!site;
        if (site) site.click();
        var panel = document.getElementById('site-panel');
        steps.sitePanel = !!panel && !panel.hidden;
        // cards: open one outside the 97 through the deep link, check badge, Esc, and every row
        var M = window.HL3.model, out = M.outside[0], inn = M.nature[0];
        steps.outsideId = !!out;
        window.HL3.card.close();
        location.hash = '#card=' + out.class_id;
        window.dispatchEvent(new HashChangeEvent('hashchange'));
        var b = document.querySelector('.modal [data-badge="outside"]');
        steps.deepLinkBadge = !!b && b.getAttribute('data-reason') === M.outsideReason(out) &&
          document.getElementById('card-title').textContent.indexOf(out.class_id) === 0 && location.hash === '#card=' + out.class_id;
        document.querySelector('#card-close').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        steps.escClears = document.querySelector('.backdrop').hidden && location.hash === '';
        var allOk = true;
        M.census.forEach(function (r) {
          window.HL3.card.open(r.class_id);
          var out2 = !!document.querySelector('.modal [data-badge="outside"]');
          if (document.getElementById('card-title').textContent.indexOf(r.class_id) !== 0 || out2 !== (M.outsideReason(r) !== null)) allOk = false;
        });
        window.HL3.card.close();
        steps.allCards = allOk;
        window.HL3.card.open('XX99');
        steps.unknownIgnored = document.querySelector('.backdrop').hidden;
        steps.indexRows = document.querySelectorAll('#census-table tbody tr').length === M.census.length;
        // texts: in both languages, with a card open and a clocks row selected, no {placeholder}
        // is left and no text key is shown raw
        var keys = Object.keys((window.HL3_TEXTS && window.HL3_TEXTS.en) || {});
        var leftovers = [];
        ['en', 'pl'].forEach(function (l) {
          window.HL3.i18n.set(l);
          [inn, out].forEach(function (r) {
            var row = document.querySelector('#windows .wrow');
            if (!row) throw new Error(l + ' missing clock row');
            row.focus();
            row.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
            if (!document.getElementById('windows-panel').textContent.trim()) throw new Error(l + ' empty clock panel');
            window.HL3.card.open(r.class_id);
            var text = document.body.innerText.replace(document.getElementById('smoke').textContent, '');
            (text.match(/\{[a-z_][a-z0-9_]*\}/g) || []).forEach(function (m) { leftovers.push(l + ' ' + m); });
            keys.forEach(function (k) { if (k.indexOf('.') > 0 && new RegExp('(^|\\s)' + k.replace(/\./g, '\\.') + '(\\s|$)').test(text)) leftovers.push(l + ' raw key ' + k); });
            window.HL3.card.close();
          });
        });
        window.HL3.i18n.set('en');
        if (leftovers.length) errors.push('texts: ' + leftovers.filter(function (x, i, a) { return a.indexOf(x) === i; }).join(', '));
        steps.textsResolved = leftovers.length === 0;
      } catch (e) { errors.push('probe: ' + e.message); }
      setTimeout(done, 500);
    }, 3000);
  });
})();
</script>
"""
i = html.rindex("</body>")
open(sys.argv[2], "w", encoding="utf-8").write(html[:i] + probe + html[i:])
PY

DOM="$("$BROWSER" --headless=new --no-sandbox --disable-gpu --use-gl=swiftshader \
  --enable-unsafe-swiftshader --virtual-time-budget=15000 --dump-dom "file://$TMP/index.html" 2>/dev/null)"
printf '%s' "$DOM" | python3 -c '
import re, sys, json, html
m = re.search(r"<pre id=\"smoke\"[^>]*>(.*?)</pre>", sys.stdin.read(), re.S)
if not m or not m.group(1).strip():
    sys.exit("smoke: no result written (page did not finish loading)")
r = json.loads(html.unescape(m.group(1)))
print("smoke:", json.dumps(r))
need = ["cell", "cellSelected", "site", "sitePanel", "outsideId", "deepLinkBadge", "escClears", "allCards", "unknownIgnored", "indexRows"]
bad = [k for k in need if not r["steps"].get(k)]
if r["errors"] or bad:
    sys.exit("smoke: FAIL errors=%s missing=%s" % (r["errors"], bad))
print("smoke: ok")
'
