#!/usr/bin/env bash
# Session 11 — downloads Lookbook & Journal photography (Unsplash) into public/images/lookbook/
# and verifies every file is a real JPEG. Usage: bash scripts/session-11-fetch-lookbook-images.sh
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/images/lookbook
mkdir -p "$OUT"
U="https://images.unsplash.com/photo-"

# name|unsplash-id|width|height
IMAGES=(
"hero|1445205170230-053b83016050|2400|1350"
"hero-mobile|1445205170230-053b83016050|1000|1500"
"look-01|1520975954732-35dd22299614|1200|1600"
"look-02|1539109136881-3be0616acf4b|1200|1600"
"look-03|1544923246-77307dd654cb|1200|1600"
"look-04|1485462537746-965f33f7f6a7|1200|1600"
"look-05|1548883354-94bcfe321cbb|1200|1600"
"look-06|1483985988355-763728e1935b|1200|1600"
"look-07|1488161628813-04466f872be2|1200|1600"
"look-08|1552374196-1ab2a1c593e8|1200|1600"
"look-09|1516257984-b1b4d707412e|1200|1600"
"look-10|1517841905240-472988babdf9|1200|1600"
"spread-01|1483664852095-d6cc6870702d|2400|1200"
"spread-02|1418985991508-e47386d96a71|2400|1200"
"journal-01|1509631179647-0177331693ae|1800|1200"
"journal-02|1490114538077-0a7f8cb49891|1800|1200"
"journal-03|1441986300917-64674bd600d8|1800|1200"
"journal-04|1469334031218-e382a71b716b|1800|1200"
"journal-05|1558769132-cb1aea458c5e|1800|1200"
"journal-06|1551232864-3f0890e580d9|1800|1200"
"inline-01|1490481651871-ab68de25d43d|1200|1500"
"inline-02|1617137968427-85924c800a22|1200|1500"
"inline-03|1441984904996-e0b6ba687e04|1200|1500"
"inline-04|1434389677669-e08b4cac3105|1200|1500"
"inline-05|1496747611176-843222e1e57c|1200|1500"
"inline-06|1507003211169-0a1dd7228f2d|1200|1500"
)

fail=0
for e in "${IMAGES[@]}"; do
  IFS='|' read -r name id w h <<<"$e"
  dest="$OUT/$name.jpg"
  if [ ! -s "$dest" ]; then
    curl -sSfL --retry 3 -o "$dest" "${U}${id}?w=${w}&h=${h}&q=80&fit=crop&crop=entropy&fm=jpg" || { echo "FAIL download $name ($id)"; rm -f "$dest"; fail=1; continue; }
  fi
  if ! file -b "$dest" | grep -q 'JPEG image data'; then echo "FAIL not-jpeg $name"; rm -f "$dest"; fail=1; continue; fi
  echo "ok  $name  $(file -b "$dest" | grep -oE '[0-9]+x[0-9]+' | tail -1)"
done
exit $fail
