#!/usr/bin/env bash
# Session 02: re-run the kith.com audit fetch and print the key token evidence.
# Downloads into /tmp/session-02-kith (untrusted data; nothing is executed).
set -euo pipefail
OUT="${1:-/tmp/session-02-kith}"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
mkdir -p "$OUT"
curl -sSL -A "$UA" -o "$OUT/home.html" https://kith.com/
THEME=$(grep -oE '//kith\.com/cdn/shop/t/[0-9]+/assets/theme\.css\?v=[0-9]+' "$OUT/home.html" | head -1)
curl -sSL -A "$UA" -o "$OUT/theme.css" "https:$THEME"
echo "theme.css: https:$THEME ($(wc -c < "$OUT/theme.css") bytes)"
echo "--- body / headings / button"
grep -oE '\.text-body,body\{[^}]*\}|\.h1,\.h2,h1,h2\{[^}]*\}|\.h3,h3\{[^}]*\}|\}\.btn\{[^}]*\}' "$OUT/theme.css"
echo "--- palette (rgb in use)"
grep -oE 'rgb\([0-9]+ [0-9]+ [0-9]+/' "$OUT/theme.css" | sort | uniq -c | sort -rn | head -12
echo "--- named spacing (sm/md)"
grep -oE '\.(p|gap)-(xxs|xs|sm|md|lg|xl|xxl)\{[^}]*\}' "$OUT/theme.css" | sort -u
echo "--- breakpoints"
grep -oE '@media \(min-width:[0-9.]+rem\)\{\.(tabletp|tabletl|desktop|widescreen|extrawide)\\:' "$OUT/theme.css" | sort -u
echo "--- header"
grep -oE '<s-header[^>]*>' "$OUT/home.html" | head -1
