# Nur Du'a — publish an update (run inside the project folder)
#   powershell -ExecutionPolicy Bypass -File .\update.ps1
$ErrorActionPreference = 'Continue'
Remove-Item src\data\afterprayer.js, src\data\wirid.js -ErrorAction SilentlyContinue  # replaced in v1.2.0
node build.js
npx wrangler deploy
git add -A
git commit -m "Nur Du'a v1.2.0 (30 Nov 2026) - prophets & pious du'as, Solat section, collated du'a, Ramadan & popular du'as"
git push
Write-Host "Updated: Cloudflare + GitHub" -ForegroundColor Green
