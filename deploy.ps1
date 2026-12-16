# deploy.ps1 — commit and push MythBridge to GitHub Pages in one command
# Usage: .\deploy.ps1 ["optional commit message"]
$git = "C:\Program Files\Git\cmd\git.exe"
# Run from the folder this script lives in (the repo), wherever it was cloned
$repo = $PSScriptRoot
Set-Location $repo

# Only publish from main: GitHub Pages serves main, so a push from another branch would be a mistake
$branch = (& $git rev-parse --abbrev-ref HEAD).Trim()
if ($branch -ne "main") {
    Write-Host "You're on '$branch', not main. Switch to main (git checkout main) before deploying." -ForegroundColor Yellow
    exit 1
}

$status = & $git status --porcelain
if (-not $status) {
    Write-Host "No changes to deploy — the site files are already up to date on GitHub." -ForegroundColor Yellow
    exit 0
}

$msg = if ($args.Count -gt 0) { $args[0] } else { "Update MythBridge content" }
# The page is index.html plus its script, app.js (kept separate so the
# Content-Security-Policy can block inline scripts)
& $git add index.html app.js
& $git commit -m $msg
& $git push origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "Deployed! GitHub Pages will rebuild in ~1 minute." -ForegroundColor Green
    Write-Host "Live site: https://zlanu.github.io/mythbridge/" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "Push failed — check your token permissions." -ForegroundColor Red
}
