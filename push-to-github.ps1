# Git Push Script for lungscan-project
# Run this script from the project root directory

Write-Host "🚀 Pushing to GitHub: lungscan-project" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Navigate to project directory
Set-Location "C:\Users\bhaga\OneDrive\Desktop\final_year_project"

# Initialize git if not already initialized
if (-not (Test-Path ".git")) {
    Write-Host "📦 Initializing Git repository..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Git initialized" -ForegroundColor Green
} else {
    Write-Host "✅ Git already initialized" -ForegroundColor Green
}

# Configure git user (update with your info)
Write-Host "👤 Configuring Git user..." -ForegroundColor Yellow
git config user.name "bhagabanpaul62"
git config user.email "your-email@example.com"  # Update this!

# Check current branch
$currentBranch = git rev-parse --abbrev-ref HEAD 2>$null
if ($currentBranch -ne "main") {
    Write-Host "🔀 Creating/switching to main branch..." -ForegroundColor Yellow
    git branch -M main
}

# Add all files
Write-Host "📁 Adding files to Git..." -ForegroundColor Yellow
git add .

# Show what will be committed
Write-Host "`n📋 Files to be committed:" -ForegroundColor Cyan
git status --short

# Commit
Write-Host "`n💾 Committing changes..." -ForegroundColor Yellow
git commit -m "Initial commit: Lung Cancer Detection System with AI consultation"

# Add remote if not exists
$remoteExists = git remote get-url origin 2>$null
if (-not $remoteExists) {
    Write-Host "🔗 Adding remote repository..." -ForegroundColor Yellow
    git remote add origin https://github.com/bhagabanpaul62/lungscan-project.git
    Write-Host "✅ Remote added" -ForegroundColor Green
} else {
    Write-Host "✅ Remote already exists: $remoteExists" -ForegroundColor Green
}

# Push to GitHub
Write-Host "`n🚀 Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
Write-Host "🌐 Repository: https://github.com/bhagabanpaul62/lungscan-project" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
