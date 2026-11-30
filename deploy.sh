#!/usr/bin/env bash
# Nur Du'a — one-command publish (macOS/Linux/Git Bash)
set -e
REPO=RiduanAhmad15/nurdua
node build.js
[ -d .git ] || git init -b main
git add -A; git diff --cached --quiet || git commit -m "Nur Du'a v1.2.0 by MohdRiduan"
if gh repo view "$REPO" >/dev/null 2>&1; then
  git remote | grep -q '^origin$' || git remote add origin "https://github.com/$REPO.git"
  git push -u origin main
else
  gh repo create "$REPO" --public --description "Nur Du'a - pocket du'a app (v1.0, by MohdRiduan)" --source . --remote origin --push
fi
npx wrangler deploy
