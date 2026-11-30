# Nur Du'a — one-command publish (Windows PowerShell)
# Run from inside this folder:   powershell -ExecutionPolicy Bypass -File .\deploy.ps1
# Needs: Node.js, Git, GitHub CLI (gh auth login), and Cloudflare login (npx wrangler login)
$ErrorActionPreference = 'Continue'  # gh/git write normal messages to stderr
$Repo = 'RiduanAhmad15/nurdua'

Write-Host "1/4  Building..." -ForegroundColor Cyan
node build.js

Write-Host "2/4  Preparing git..." -ForegroundColor Cyan
if (-not (Test-Path .git)) { git init -b main | Out-Null }
git add -A
git diff --cached --quiet
if ($LASTEXITCODE -ne 0) { git commit -m "Nur Du'a v1.2.0 by MohdRiduan" | Out-Null }

Write-Host "3/4  Pushing to GitHub $Repo ..." -ForegroundColor Cyan
$null = gh repo view $Repo 2>&1
if ($LASTEXITCODE -ne 0) {
  gh repo create $Repo --public --description "Nur Du'a - pocket du'a app (v1.0, by MohdRiduan)" --source . --remote origin --push
} else {
  if (-not (git remote | Select-String -Quiet '^origin$')) { git remote add origin "https://github.com/$Repo.git" }
  git push -u origin main
}

Write-Host "4/4  Deploying to Cloudflare Workers..." -ForegroundColor Cyan
npx wrangler deploy

Write-Host "Done. Your live link is shown above (https://nurdua.<your-subdomain>.workers.dev)." -ForegroundColor Green
