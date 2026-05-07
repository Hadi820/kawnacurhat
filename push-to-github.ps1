# ============================================
# PUSH TO GITHUB - SAFE SCRIPT (PowerShell)
# Script untuk push project ke GitHub dengan aman
# ============================================

Write-Host "🚀 Kawan Curhat - Push to GitHub" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# 1. Check if .env files exist
Write-Host "📋 Step 1: Checking sensitive files..." -ForegroundColor Yellow
if ((Test-Path ".env") -or (Test-Path ".env.local")) {
    Write-Host "⚠️  Warning: .env files found" -ForegroundColor Yellow
    Write-Host "   These files will NOT be committed (protected by .gitignore)" -ForegroundColor Gray
} else {
    Write-Host "✅ No .env files found" -ForegroundColor Green
}
Write-Host ""

# 2. Check .gitignore
Write-Host "📋 Step 2: Verifying .gitignore..." -ForegroundColor Yellow
$gitignoreContent = Get-Content .gitignore -Raw
if ($gitignoreContent -match ".env" -and $gitignoreContent -match "node_modules") {
    Write-Host "✅ .gitignore configured correctly" -ForegroundColor Green
} else {
    Write-Host "❌ .gitignore not configured properly" -ForegroundColor Red
    exit 1
}
Write-Host ""

# 3. Initialize git if needed
Write-Host "📋 Step 3: Initializing git..." -ForegroundColor Yellow
if (!(Test-Path ".git")) {
    git init
    Write-Host "✅ Git initialized" -ForegroundColor Green
} else {
    Write-Host "✅ Git already initialized" -ForegroundColor Green
}
Write-Host ""

# 4. Add remote
Write-Host "📋 Step 4: Adding remote repository..." -ForegroundColor Yellow
$remotes = git remote
if ($remotes -contains "origin") {
    Write-Host "⚠️  Remote 'origin' already exists" -ForegroundColor Yellow
    Write-Host "   Current remote:" -ForegroundColor Gray
    git remote -v
} else {
    git remote add origin https://github.com/nopianhadii819-eng/kawancuhrat.git
    Write-Host "✅ Remote added" -ForegroundColor Green
}
Write-Host ""

# 5. Add files
Write-Host "📋 Step 5: Adding files..." -ForegroundColor Yellow
git add .
Write-Host "✅ Files added" -ForegroundColor Green
Write-Host ""

# 6. Show status
Write-Host "📋 Step 6: Checking status..." -ForegroundColor Yellow
Write-Host "Files to be committed:" -ForegroundColor Gray
git status --short
Write-Host ""

# 7. Check for sensitive files in staging
Write-Host "📋 Step 7: Checking for sensitive files..." -ForegroundColor Yellow
$stagedFiles = git diff --cached --name-only
$sensitiveFiles = $stagedFiles | Where-Object { $_ -match "\.env$|\.env\.local$|\.env\.production$" }
if ($sensitiveFiles) {
    Write-Host "❌ ERROR: Sensitive files detected in staging!" -ForegroundColor Red
    Write-Host "   Please remove them before committing" -ForegroundColor Red
    exit 1
} else {
    Write-Host "✅ No sensitive files in staging" -ForegroundColor Green
}
Write-Host ""

# 8. Commit
Write-Host "📋 Step 8: Creating commit..." -ForegroundColor Yellow
$commitMsg = Read-Host "Enter commit message (or press Enter for default)"
if ([string]::IsNullOrWhiteSpace($commitMsg)) {
    $commitMsg = "Initial commit: Kawan Curhat website with Supabase integration"
}
git commit -m $commitMsg
Write-Host "✅ Commit created" -ForegroundColor Green
Write-Host ""

# 9. Set branch to main
Write-Host "📋 Step 9: Setting branch to main..." -ForegroundColor Yellow
git branch -M main
Write-Host "✅ Branch set to main" -ForegroundColor Green
Write-Host ""

# 10. Push
Write-Host "📋 Step 10: Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "⚠️  This will push to: https://github.com/nopianhadii819-eng/kawancuhrat.git" -ForegroundColor Yellow
$confirm = Read-Host "Continue? (y/n)"
if ($confirm -eq "y" -or $confirm -eq "Y") {
    git push -u origin main
    Write-Host ""
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🎉 Done! Your project is now on GitHub" -ForegroundColor Cyan
    Write-Host "   Repository: https://github.com/nopianhadii819-eng/kawancuhrat" -ForegroundColor Gray
} else {
    Write-Host "⚠️  Push cancelled" -ForegroundColor Yellow
}
Write-Host ""

# 11. Next steps
Write-Host "📝 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Visit: https://github.com/nopianhadii819-eng/kawancuhrat" -ForegroundColor Gray
Write-Host "   2. Setup deployment (Vercel/Netlify)" -ForegroundColor Gray
Write-Host "   3. Add GitHub Secrets for CI/CD" -ForegroundColor Gray
Write-Host "   4. Invite collaborators (if needed)" -ForegroundColor Gray
Write-Host ""
Write-Host "⚠️  IMPORTANT:" -ForegroundColor Yellow
Write-Host "   - Never commit .env files" -ForegroundColor Gray
Write-Host "   - Keep credentials secure" -ForegroundColor Gray
Write-Host "   - Review code before pushing" -ForegroundColor Gray
Write-Host ""
