# Docker Deployment Guide

This guide explains how to deploy the Lung Cancer Detection System using Docker and Nginx with your domain.

## Prerequisites

- Docker and Docker Compose installed
- A domain name (e.g., `yourdomain.com`)
- DNS configured to point to your server's IP address:
  - `A` record: `yourdomain.com` → your server IP
  - `A` record: `api.yourdomain.com` → your server IP

## Quick Start

### 1. Update Configuration

Edit `docker-compose.yml` and `nginx/sites-enabled/lung-cancer.conf`:

- Replace `yourdomain.com` with your actual domain

Edit `.env.production`:

```bash
DOMAIN=yourdomain.com
API_DOMAIN=api.yourdomain.com
GEMINI_API_KEY=your_actual_api_key
LETSENCRYPT_EMAIL=your-email@example.com
```

Copy to production environment:

```bash
cp .env.production backend/.env
```

### 2. Build and Run

```bash
# Build all containers
docker-compose build

# Start all services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### 3. Setup SSL Certificate (Let's Encrypt)

**Option A: Using Certbot (Recommended)**

```bash
# Install certbot
docker run -it --rm \
  -v ./nginx/ssl:/etc/letsencrypt \
  -v ./nginx/certbot:/var/www/certbot \
  certbot/certbot certonly \
  --webroot \
  --webroot-path=/var/www/certbot \
  --email your-email@example.com \
  --agree-tos \
  --no-eff-email \
  -d yourdomain.com \
  -d www.yourdomain.com \
  -d api.yourdomain.com

# Copy certificates
cp nginx/ssl/live/yourdomain.com/fullchain.pem nginx/ssl/
cp nginx/ssl/live/yourdomain.com/privkey.pem nginx/ssl/

# Restart nginx
docker-compose restart nginx
```

**Option B: Using Self-Signed Certificate (Development Only)**

```bash
# Create SSL directory
mkdir -p nginx/ssl

# Generate self-signed certificate
docker run --rm -v ./nginx/ssl:/ssl alpine/openssl req -x509 -nodes -days 365 \
  -newkey rsa:2048 \
  -keyout /ssl/privkey.pem \
  -out /ssl/fullchain.pem \
  -subj "/C=US/ST=State/L=City/O=Organization/CN=yourdomain.com"

# Restart nginx
docker-compose restart nginx
```

### 4. Auto-Renewal Setup (Let's Encrypt)

Add to crontab:

```bash
# Renew certificates every 12 hours
0 */12 * * * docker run --rm -v ./nginx/ssl:/etc/letsencrypt -v ./nginx/certbot:/var/www/certbot certbot/certbot renew && docker-compose restart nginx
```

## Services

After deployment, your application will be available at:

- **Frontend**: https://yourdomain.com
- **Backend API**: https://api.yourdomain.com
- **ML Server**: Internal only (not exposed)

## Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# Restart a specific service
docker-compose restart backend

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f ml-server

# Rebuild after code changes
docker-compose up -d --build

# Remove all containers and volumes
docker-compose down -v

# Execute command in container
docker-compose exec backend sh
docker-compose exec ml-server bash
```

## Health Checks

Check service health:

```bash
# Backend
curl http://localhost:3001/health

# ML Server
curl http://localhost:5000/health

# Frontend
curl http://localhost:5173
```

## Troubleshooting

### Port already in use

```bash
# Find process using port
netstat -ano | findstr :80
netstat -ano | findstr :443

# Or stop existing services
docker-compose down
```

### SSL Certificate Issues

```bash
# Check certificate
openssl x509 -in nginx/ssl/fullchain.pem -text -noout

# Test SSL
curl -vI https://yourdomain.com
```

### Container not starting

```bash
# Check logs
docker-compose logs -f [service-name]

# Inspect container
docker inspect lung-cancer-backend

# Check resources
docker stats
```

### Backend can't reach ML Server

```bash
# Test network connectivity
docker-compose exec backend ping ml-server

# Check network
docker network inspect final_year_project_lung-cancer-network
```

## Production Optimizations

### 1. Enable Docker Logging

```yaml
# Add to docker-compose.yml under each service
logging:
  driver: "json-file"
  options:
    max-size: "10m"
    max-file: "3"
```

### 2. Resource Limits

```yaml
# Add to docker-compose.yml under each service
deploy:
  resources:
    limits:
      cpus: "1"
      memory: 2G
    reservations:
      cpus: "0.5"
      memory: 1G
```

### 3. Security Hardening

- Use secrets instead of environment variables for sensitive data
- Run containers as non-root user
- Enable AppArmor/SELinux profiles
- Regular security updates: `docker-compose pull && docker-compose up -d`

## Monitoring

### Setup Nginx Access Logs

```bash
# View access logs
docker-compose exec nginx tail -f /var/log/nginx/access.log

# View error logs
docker-compose exec nginx tail -f /var/log/nginx/error.log
```

### Container Stats

```bash
# Real-time stats
docker stats

# Specific container
docker stats lung-cancer-backend
```

## Backup

```bash
# Backup ML model
docker cp lung-cancer-ml-server:/app/model ./backup/model

# Backup uploads
docker cp lung-cancer-backend:/app/uploads ./backup/uploads

# Backup database (if using)
docker-compose exec backend npm run backup
```

## Update Process

```bash
# Pull latest code
git pull origin main

# Rebuild and restart
docker-compose up -d --build

# Or for zero-downtime
docker-compose up -d --no-deps --build backend
```

## DNS Configuration

Point your domain to your server:

```
Type    Name                Value           TTL
A       @                   your.server.ip  3600
A       www                 your.server.ip  3600
A       api                 your.server.ip  3600
```

## Firewall Configuration

```bash
# Allow HTTP and HTTPS
ufw allow 80/tcp
ufw allow 443/tcp

# Or for Windows
netsh advfirewall firewall add rule name="HTTP" dir=in action=allow protocol=TCP localport=80
netsh advfirewall firewall add rule name="HTTPS" dir=in action=allow protocol=TCP localport=443
```

## Support

For issues, check:

1. Container logs: `docker-compose logs -f`
2. Nginx logs: `./nginx/logs/`
3. Health endpoints
4. DNS propagation: https://dnschecker.org/
