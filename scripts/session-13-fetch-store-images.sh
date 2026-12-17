#!/usr/bin/env bash
# Session 13 — downloads flagship store + hospitality photography (Unsplash) into public/images/stores.
# Usage: bash scripts/session-13-fetch-store-images.sh
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/images/stores
mkdir -p "$OUT"
U="https://images.unsplash.com/photo-"

# name|unsplash-id|width
IMAGES=(
"stores-hero|1441986300917-64674bd600d8|2400"
"lisbon|1585208798174-6cedd86e019a|1600"
"lisbon-2|1548707309-dcebeab9ea9b|1600"
"lisbon-3|1580323956656-26bbb1206e34|1600"
"porto|1555881400-74d7acaacd8b|1600"
"porto-2|1513735492246-483525079686|1600"
"paris|1522093007474-d86e9bf7ba6f|1600"
"paris-2|1499856871958-5b9627545d1a|1600"
"new-york|1496442226666-8d4d0e62e6e9|1600"
"new-york-2|1534430480872-3498386e7856|1600"
"tokyo|1540959733332-eab4deabeeaf|1600"
"tokyo-2|1503899036084-c55cdd92da26|1600"
"tokyo-3|1536098561742-ca998e48cbcc|1600"
"london|1520986606214-8b456906c813|1600"
"london-2|1513635269975-59663e0ac1ad|1600"
"interior-1|1441986300917-64674bd600d8|1600"
"interior-2|1567401893414-76b7b1e5a7a5|1600"
"interior-3|1601924994987-69e26d50dc26|1600"
"interior-4|1556740758-90de374c12ad|1600"
"interior-5|1534452203293-494d7ddbf7e0|1600"
"cafe-hero|1554118811-1e0d58224f24|2400"
"cafe-bar|1453614512568-c4024d13c247|1600"
"cafe-sign|1501339847302-ac426a4a7cbb|1600"
"cafe-hall|1555396273-367ea4eb4db5|1600"
"cafe-interior|1521017432531-fbd92d768814|1600"
"cafe-garden|1600093463592-8e36ae95ef56|1600"
"cafe-pourover|1442512595331-e89e73853f31|1600"
"cafe-cheers|1495474472287-4d71bcdd2085|1600"
"cafe-latte|1509042239860-f550ce710b93|1600"
"cafe-espresso|1559496417-e7f25cb247f3|1600"
"cafe-beans|1511920170033-f8396924c348|1600"
"cafe-front|1528698827591-e19ccd7bc23d|1600"
"cafe-window|1445116572660-236099ec97a0|1600"
"cafe-tools|1497935586351-b67a49e012bf|1600"
"bar|1514933651103-005eec06c04b|1600"
"restaurant|1517248135467-4c7edcad34c4|1600"
)

for row in "${IMAGES[@]}"; do
  IFS='|' read -r name id w <<<"$row"
  dest="$OUT/$name.jpg"
  [ -s "$dest" ] && continue
  curl -fsSL --retry 3 -o "$dest" "${U}${id}?w=${w}&q=78&fm=jpg&auto=format&fit=max"
  echo "✓ $dest"
done
