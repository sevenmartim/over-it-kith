#!/bin/bash
# usage: run-parallel.sh NN
NN=$1
ROOT=/workspace/over-it-kith
WT=/workspace/over-it-kith-wt/session-$NN
LINE=$(awk -F'\t' -v n="$NN" '$1==n' $ROOT/sessions/roadmap.tsv)
DIR=$(echo "$LINE" | cut -f2)
TASK=$(echo "$LINE" | cut -f3)
TITLE=$(echo "$TASK" | cut -c1-70)
PROMPT="You are Session $NN of a multi-session build of an OVER IT storefront that replicates the look and structure of kith.com. This is an isolated git worktree on branch session-$NN, based on Session 01's foundation (React + Vite + TypeScript + Tailwind v4 + react-router-dom). Other sessions (02-19) are running IN PARALLEL in other worktrees, each owning different files. A later Session 20 will integrate every feature module into src/App.tsx, routes, header and footer.

YOUR TASK:
$TASK

STRICT FILE OWNERSHIP RULES (to guarantee conflict-free merges):
- Write ONLY inside: $DIR. You may additionally add NEW files under public/images/<your-feature>/ or scripts/ that are uniquely named for session $NN.
- Do NOT modify any existing file: not src/App.tsx, package.json, package-lock.json, vite.config.ts, tsconfig.json, src/index.css, src/main.tsx, existing components, pages, data, context or config. Read them freely to match types, conventions and styling.
- Build self-contained, exported components (default export for the main component) with clear TypeScript props so Session 20 can drop them in. If your component needs data, import existing data modules read-only (src/data/products.ts, src/data/collections.ts, src/config/brand.ts, src/context/StoreContext.tsx) — never edit them.
- Add a short $DIR/README.md (or docs note) describing the exported components, their props, and how Session 20 should wire them in (routes, replacements).
- Do not add npm dependencies. Do not start long-running servers. Do not commit node_modules (it is a symlink).
- Design: Kith aesthetic — white background, #F5F5F5 tiles, black ink, #666 muted, #E5E5E5 hairlines, uppercase micro-tracking labels (use the existing .micro utility), sharp corners. Brand OVER IT. Responsive at 1440 and 390. Every image must be a real existing file (verify with 'file' / HTTP status) — zero broken images.
- If your feature is a page, you cannot add routes; just export the page component.

FINISH:
1. Run: npx tsc --noEmit && npm run build  — fix all errors (including in your new files).
2. git add your new files only and commit: git commit -m \"session-$NN: <short title>\"
3. Print a short summary listing exported components and integration notes."
echo "$PROMPT" > $ROOT/sessions/session-$NN.prompt.md
cd $WT || exit 1
LOG=$ROOT/sessions/session-$NN.log
echo "=== Session $NN started $(date '+%Y-%m-%d %H:%M:%S %Z') ===" > $LOG
STATUS=fail
for attempt in 1 2 3; do
  /home/box/.local/bin/claude -p "$PROMPT" --dangerously-skip-permissions --output-format text >> $LOG 2>&1
  RC=$?
  echo "=== claude exit $RC (attempt $attempt) ===" >> $LOG
  # verify
  npx tsc --noEmit >> $LOG 2>&1 && npm run build >> $LOG 2>&1
  BRC=$?
  if [ -n "$(git status --porcelain --untracked-files=all | grep -v node_modules)" ]; then git add -A -- . ':!node_modules' && git commit -q -m "session-$NN: finalize uncommitted work"; fi
  COMMITS=$(git rev-list --count main..HEAD)
  if [ $BRC -eq 0 ] && [ $COMMITS -gt 0 ]; then STATUS=ok; break; fi
  echo "=== retry needed: build=$BRC commits=$COMMITS ===" >> $LOG
done
echo "=== Session $NN finished $(date '+%Y-%m-%d %H:%M:%S %Z') status=$STATUS ===" >> $LOG
echo "$STATUS" > $ROOT/sessions/.status-$NN
