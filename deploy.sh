#!/bin/bash

# Quick Deploy Script for Lung Cancer Detection System

set -e

echo "==================================="
echo "Lung Cancer Detection - Quick Deploy"
echo "==================================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose found"

# Prompt for domain
read -p "Enter your domain name (e.g., example.com): " DOMAIN
read -p "Enter your email for SSL certificate: " EMAIL
read -p "Enter your Gemini API key: " GEMINI_KEY

# Update configurations
echo "📝 Updating configurations..."

# Update docker-compose.yml
sed -i "s/yourdomain.com/$DOMAIN/g" docker-compose.yml

# Update nginx config
sed -i "s/yourdomain.com/$DOMAIN/g" nginx/sites-enabled/lung-cancer.conf

# Create production .env
cat > backend/.env << EOF
PORT=3001
NODE_ENV=production
ML_SERVER_URL=http://ml-server:5000
CORS_ORIGIN=https://$DOMAIN
GEMINI_API_KEY=$GEMINI_KEY
EOF

echo "✅ Configuration updated"

# Build containers
echo "🔨 Building Docker containers..."
docker-compose build

echo "✅ Build complete"

# Create SSL directory
mkdir -p nginx/ssl
mkdir -p nginx/certbot

# Ask if user wants to setup SSL
read -p "Do you want to setup SSL with Let's Encrypt? (y/n): " setup_ssl

if [ "$setup_ssl" = "y" ]; then
    echo "🔐 Setting up SSL certificate..."
    
    # Start nginx temporarily
    docker-compose up -d nginx
    
    # Get certificate
    docker run -it --rm \
      -v $(pwd)/nginx/ssl:/etc/letsencrypt \
      -v $(pwd)/nginx/certbot:/var/www/certbot \
      certbot/certbot certonly \
      --webroot \
      --webroot-path=/var/www/certbot \
      --email $EMAIL \
      --agree-tos \
      --no-eff-email \
      -d $DOMAIN \
      -d www.$DOMAIN \
      -d api.$DOMAIN
    
    # Copy certificates
    cp nginx/ssl/live/$DOMAIN/fullchain.pem nginx/ssl/
    cp nginx/ssl/live/$DOMAIN/privkey.pem nginx/ssl/
    
    echo "✅ SSL certificate installed"
else
    echo "⚠️  Using self-signed certificate (dev only)"
    docker run --rm -v $(pwd)/nginx/ssl:/ssl alpine/openssl req -x509 -nodes -days 365 \
      -newkey rsa:2048 \
      -keyout /ssl/privkey.pem \
      -out /ssl/fullchain.pem \
      -subj "/C=US/ST=State/L=City/O=Organization/CN=$DOMAIN"
fi

# Start all services
echo "🚀 Starting services..."
docker-compose up -d

echo ""
echo "==================================="
echo "✅ Deployment Complete!"
echo "==================================="
echo ""
echo "Your application is running at:"
echo "  Frontend: https://$DOMAIN"
echo "  API: https://api.$DOMAIN"
echo ""
echo "Useful commands:"
echo "  View logs: docker-compose logs -f"
echo "  Stop: docker-compose down"
echo "  Restart: docker-compose restart"
echo ""
echo "Make sure your DNS is configured:"
echo "  A record: $DOMAIN → your server IP"
echo "  A record: api.$DOMAIN → your server IP"
echo "==================================="
