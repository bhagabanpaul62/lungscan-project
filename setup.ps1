# Setup Script for Lung Cancer Detection System
# This script helps set up all three components of the project

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Lung Cancer Detection System Setup" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Function to check if a command exists
function Test-CommandExists {
    param($command)
    $null = Get-Command $command -ErrorAction SilentlyContinue
    return $?
}

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
$nodeExists = Test-CommandExists "node"
$pythonExists = Test-CommandExists "python"

if (-not $nodeExists) {
    Write-Host "ERROR: Node.js is not installed!" -ForegroundColor Red
    exit 1
}

if (-not $pythonExists) {
    Write-Host "ERROR: Python is not installed!" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Node.js found: $(node --version)" -ForegroundColor Green
Write-Host "✓ Python found: $(python --version)" -ForegroundColor Green
Write-Host ""

# Setup Backend
Write-Host "Setting up Backend Server..." -ForegroundColor Yellow
Set-Location -Path "backend"
if (Test-Path ".env") {
    Write-Host "✓ Backend .env already exists" -ForegroundColor Green
} else {
    Copy-Item ".env.example" ".env"
    Write-Host "✓ Created backend .env from .env.example" -ForegroundColor Green
}
npm install
Write-Host "✓ Backend dependencies installed" -ForegroundColor Green
Set-Location -Path ".."
Write-Host ""

# Setup Frontend
Write-Host "Setting up Frontend..." -ForegroundColor Yellow
Set-Location -Path "frontend"
if (Test-Path ".env") {
    Write-Host "✓ Frontend .env already exists" -ForegroundColor Green
} else {
    Copy-Item ".env.example" ".env"
    Write-Host "✓ Created frontend .env from .env.example" -ForegroundColor Green
}
npm install
Write-Host "✓ Frontend dependencies installed" -ForegroundColor Green
Set-Location -Path ".."
Write-Host ""

# Setup ML Server
Write-Host "Setting up ML Server..." -ForegroundColor Yellow
Set-Location -Path "ml_server"
if (Test-Path ".env") {
    Write-Host "✓ ML Server .env already exists" -ForegroundColor Green
} else {
    Copy-Item ".env.example" ".env"
    Write-Host "✓ Created ML Server .env from .env.example" -ForegroundColor Green
}

# Create virtual environment
if (-not (Test-Path "venv")) {
    Write-Host "Creating Python virtual environment..." -ForegroundColor Yellow
    python -m venv venv
    Write-Host "✓ Virtual environment created" -ForegroundColor Green
}

# Activate virtual environment and install dependencies
Write-Host "Installing Python dependencies..." -ForegroundColor Yellow
& "venv\Scripts\Activate.ps1"
pip install -r req.txt
Write-Host "✓ Python dependencies installed" -ForegroundColor Green
Set-Location -Path ".."
Write-Host ""

# Summary
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the application:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Start ML Server:" -ForegroundColor Cyan
Write-Host "   cd ml_server" -ForegroundColor White
Write-Host "   venv\Scripts\activate" -ForegroundColor White
Write-Host "   python model_server.py" -ForegroundColor White
Write-Host ""
Write-Host "2. Start Backend Server (in new terminal):" -ForegroundColor Cyan
Write-Host "   cd backend" -ForegroundColor White
Write-Host "   npm start" -ForegroundColor White
Write-Host ""
Write-Host "3. Start Frontend (in new terminal):" -ForegroundColor Cyan
Write-Host "   cd frontend" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Access the application at: http://localhost:5173" -ForegroundColor Green
