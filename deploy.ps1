# Quick Deploy Script for Windows (PowerShell)

Write-Host "===================================" -ForegroundColor Green
Write-Host "Lung Cancer Detection - Quick Deploy" -ForegroundColor Green
Write-Host "===================================" -ForegroundColor Green

# Check if Docker is installed
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Docker is not installed. Please install Docker Desktop first." -ForegroundColor Red
    exit 1
}

Write-Host "✅ Docker found" -ForegroundColor Green

# Get configuration
$DOMAIN = Read-Host "Enter your domain name (e.g., example.com)"
$EMAIL = Read-Host "Enter your email for SSL certificate"
$GEMINI_KEY = Read-Host "Enter your Gemini API key"

Write-Host "📝 Updating configurations..." -ForegroundColor Yellow

# Update docker-compose.yml
(Get-Content docker-compose.yml) -replace 'yourdomain.com', $DOMAIN | Set-Content docker-compose.yml

# Update nginx config
(Get-Content nginx\sites-enabled\lung-cancer.conf) -replace 'yourdomain.com', $DOMAIN | Set-Content nginx\sites-enabled\lung-cancer.conf

# Create production .env
@"
PORT=3001
NODE_ENV=production
ML_SERVER_URL=http://ml-server:5000
CORS_ORIGIN=https://$DOMAIN
GEMINI_API_KEY=$GEMINI_KEY
"@ | Set-Content backend\.env

Write-Host "✅ Configuration updated" -ForegroundColor Green

# Build containers
Write-Host "🔨 Building Docker containers..." -ForegroundColor Yellow
docker-compose build

Write-Host "✅ Build complete" -ForegroundColor Green

# Create SSL directory
New-Item -ItemType Directory -Force -Path nginx\ssl | Out-Null
New-Item -ItemType Directory -Force -Path nginx\certbot | Out-Null

# Ask about SSL
$setup_ssl = Read-Host "Do you want to setup SSL with Let's Encrypt? (y/n)"

if ($setup_ssl -eq "y") {
    Write-Host "⚠️  For production SSL, please use a Linux server or manually configure Let's Encrypt" -ForegroundColor Yellow
    Write-Host "Creating self-signed certificate for now..." -ForegroundColor Yellow
    
    docker run --rm -v ${PWD}/nginx/ssl:/ssl alpine/openssl req -x509 -nodes -days 365 `
      -newkey rsa:2048 `
      -keyout /ssl/privkey.pem `
      -out /ssl/fullchain.pem `
      -subj "/C=US/ST=State/L=City/O=Organization/CN=$DOMAIN"
} else {
    Write-Host "Creating self-signed certificate..." -ForegroundColor Yellow
    
    docker run --rm -v ${PWD}/nginx/ssl:/ssl alpine/openssl req -x509 -nodes -days 365 `
      -newkey rsa:2048 `
      -keyout /ssl/privkey.pem `
      -out /ssl/fullchain.pem `
      -subj "/C=US/ST=State/L=City/O=Organization/CN=$DOMAIN"
}

Write-Host "✅ SSL certificate created" -ForegroundColor Green

# Start all services
Write-Host "🚀 Starting services..." -ForegroundColor Yellow
docker-compose up -d

Write-Host ""
Write-Host "===================================" -ForegroundColor Green
Write-Host "✅ Deployment Complete!" -ForegroundColor Green
Write-Host "===================================" -ForegroundColor Green
Write-Host ""
Write-Host "Your application is running at:"
Write-Host "  Frontend: https://$DOMAIN" -ForegroundColor Cyan
Write-Host "  API: https://api.$DOMAIN" -ForegroundColor Cyan
Write-Host ""
Write-Host "View status: docker-compose ps" -ForegroundColor Yellow
Write-Host "View logs: docker-compose logs -f" -ForegroundColor Yellow
Write-Host "Stop: docker-compose down" -ForegroundColor Yellow
Write-Host ""
Write-Host "Make sure your DNS is configured:" -ForegroundColor Magenta
Write-Host "  A record: $DOMAIN → your server IP"
Write-Host "  A record: api.$DOMAIN → your server IP"
Write-Host "===================================" -ForegroundColor Green
