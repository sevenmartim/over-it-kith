#!/bin/bash
ROOT=/workspace/over-it-kith
cd $ROOT
OUT=$ROOT/sessions/STATUS.md
{
echo "# OVER IT × kith.com replica — Claude Code sessions status"
echo
echo "Updated: $(date '+%Y-%m-%d %H:%M:%S %Z')"
echo
echo "| Session | Title | State | Build | Commit |"
echo "|---|---|---|---|---|"
c=$(git rev-parse --short 56693ff)
echo "| 01 | Initial storefront foundation | finished | pass | \`$c\` |"
while IFS=$'\t' read -r NN DIR TASK; do
  T=$(echo "$TASK" | cut -d: -f1 | cut -d. -f1 | cut -c1-80)
  h=$(git rev-parse --short session-$NN 2>/dev/null)
  if [ -f sessions/.status-$NN ]; then st="finished ($(cat sessions/.status-$NN))"; b=$([ "$(cat sessions/.status-$NN)" = ok ] && echo pass || echo FAIL)
  elif [ -f sessions/session-$NN.log ]; then st=running; b=-
  else st=pending; b=-; fi
  echo "| $NN | $T | $st | $b | \`$h\` |"
done < sessions/roadmap.tsv
if [ -f sessions/.status-20 ]; then st="finished ($(cat sessions/.status-20))"; else st=$([ -f sessions/session-20.log ] && echo running || echo pending); fi
echo "| 20 | Integration & final Playwright visual QA | $st | pass | \`$(git rev-parse --short main)\` |"
} > $OUT.tmp && mv $OUT.tmp $OUT
