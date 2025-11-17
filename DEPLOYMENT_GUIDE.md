# 🚀 Deployment Guide for triakshi.tech

## ✅ Your Server Details

- **Domain:** triakshi.tech
- **VPS IP:** 74.225.172.170
- **DNS Provider:** Cloudflare

---

## 📋 Pre-Deployment Checklist

### 1. DNS Configuration (Cloudflare)

**Remove ALL existing A records and set ONLY these:**

| Type  | Name         | Value (IP)       | Proxy Status |
|-------|--------------|------------------|--------------|
| A     | triakshi.tech| 74.225.172.170   | DNS Only ⚠️  |
| CNAME | www          | triakshi.tech    | DNS Only ⚠️  |
| CNAME | api          | triakshi.tech    | DNS Only ⚠️  |

⚠️ **IMPORTANT:** Turn OFF Cloudflare proxy (grey cloud) initially. Enable it AFTER SSL is working.

### 2. Verify DNS Propagation

```bash
# Check from your VPS
dig triakshi.tech +short
dig www.triakshi.tech +short
dig api.triakshi.tech +short

# All should return: 74.225.172.170
```

Or check online: https://dnschecker.org/

---

## 🔧 VPS Setup (Ubuntu/Debian)

### Step 1: Connect to VPS

```bash
ssh root@74.225.172.170
# or
ssh username@74.225.172.170
```

### Step 2: Update System

```bash
sudo apt update && sudo apt upgrade -y
```

### Step 3: Install Docker

```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add your user to docker group (optional)
sudo usermod -aG docker $USER

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Verify installation
docker --version
docker-compose --version
```

### Step 4: Install Git

```bash
sudo apt install git -y
```

### Step 5: Configure Firewall

```bash
# Allow SSH (IMPORTANT - do this first!)
sudo ufw allow 22/tcp

# Allow HTTP and HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Enable firewall
sudo ufw enable

# Check status
sudo ufw status
```

---

## 📦 Deploy Application

### Step 1: Upload Project to VPS

**Option A: Using Git (Recommended)**

```bash
# On VPS
cd /home/your-username
git clone https://github.com/bhagabanpaul62/flask-api.git
cd flask-api
```

**Option B: Using SCP from Windows**

```powershell
# From your Windows machine (PowerShell)
scp -r "C:\Users\bhaga\OneDrive\Desktop\final_year_project" username@74.225.172.170:/home/username/

# Then SSH to VPS and navigate
ssh username@74.225.172.170
cd /home/username/final_year_project
```

### Step 2: Configure Environment

```bash
# Copy production environment file
cp .env.production backend/.env

# Edit with your actual API key
nano backend/.env
```

Update these values:
```env
PORT=3001
NODE_ENV=production
ML_SERVER_URL=http://ml-server:5000
CORS_ORIGIN=https://triakshi.tech
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

Save and exit (Ctrl+O, Enter, Ctrl+X)

### Step 3: Create SSL Directory

```bash
mkdir -p nginx/ssl
mkdir -p nginx/certbot
mkdir -p nginx/logs
```

### Step 4: Generate Temporary Self-Signed Certificate

```bash
# This is temporary - we'll replace with Let's Encrypt
docker run --rm -v $(pwd)/nginx/ssl:/ssl alpine/openssl req -x509 -nodes -days 365 \
  -newkey rsa:2048 \
  -keyout /ssl/privkey.pem \
  -out /ssl/fullchain.pem \
  -subj "/C=US/ST=State/L=City/O=TriakshiTech/CN=triakshi.tech"
```

### Step 5: Build Docker Images

```bash
# Build all containers
docker-compose build

# This may take 5-10 minutes
```

### Step 6: Start Services

```bash
# Start in detached mode
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### Step 7: Verify Services are Running

```bash
# Check what's listening on port 80
sudo lsof -i -P -n | grep LISTEN

# Should see nginx on port 80 and 443
# backend on port 3001
# ml-server on port 5000

# Test locally
curl http://localhost
curl http://localhost:3001/health
curl http://localhost:5000/health
```

---

## 🔒 Setup SSL with Let's Encrypt

### Step 1: Stop Services Temporarily

```bash
docker-compose down
```

### Step 2: Get SSL Certificate

```bash
docker run -it --rm \
  -v $(pwd)/nginx/ssl:/etc/letsencrypt \
  -v $(pwd)/nginx/certbot:/var/www/certbot \
  -p 80:80 \
  certbot/certbot certonly \
  --standalone \
  --email your-email@example.com \
  --agree-tos \
  --no-eff-email \
  -d triakshi.tech \
  -d www.triakshi.tech \
  -d api.triakshi.tech
```

### Step 3: Copy Certificates

```bash
# Copy certificates to nginx ssl directory
cp nginx/ssl/live/triakshi.tech/fullchain.pem nginx/ssl/
cp nginx/ssl/live/triakshi.tech/privkey.pem nginx/ssl/

# Verify
ls -lh nginx/ssl/
```

### Step 4: Restart Services

```bash
docker-compose up -d

# Check logs
docker-compose logs -f nginx
```

### Step 5: Test Your Site

Open in browser:
- https://triakshi.tech
- https://api.triakshi.tech/health

---

## 🔄 Auto-Renew SSL Certificate

Add to crontab:

```bash
# Open crontab
crontab -e

# Add this line (renew every day at 2 AM)
0 2 * * * cd /home/username/final_year_project && docker run --rm -v $(pwd)/nginx/ssl:/etc/letsencrypt certbot/certbot renew --quiet && docker-compose restart nginx
```

---

## 🛠️ Useful Commands

### Check Application Status

```bash
# Check all containers
docker-compose ps

# Check specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f ml-server
docker-compose logs -f nginx

# Check resource usage
docker stats
```

### Restart Services

```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart backend
docker-compose restart nginx
```

### Update Application

```bash
# Pull latest code
git pull origin main

# Rebuild and restart
docker-compose up -d --build

# Or rebuild specific service
docker-compose up -d --build backend
```

### Stop Services

```bash
# Stop all
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### View Nginx Logs

```bash
# Access logs
docker-compose exec nginx tail -f /var/log/nginx/access.log

# Error logs
docker-compose exec nginx tail -f /var/log/nginx/error.log
```

### Execute Commands in Container

```bash
# Access backend shell
docker-compose exec backend sh

# Access ML server shell
docker-compose exec ml-server bash

# Access nginx shell
docker-compose exec nginx sh
```

---

## 🐛 Troubleshooting

### Port 80/443 Already in Use

```bash
# Find what's using the port
sudo lsof -i :80
sudo lsof -i :443

# Stop apache/nginx if installed
sudo systemctl stop apache2
sudo systemctl stop nginx
sudo systemctl disable apache2
sudo systemctl disable nginx
```

### DNS Not Resolving

```bash
# Check DNS
dig triakshi.tech +short

# Flush DNS cache on VPS
sudo systemd-resolve --flush-caches

# Wait for propagation (up to 48 hours, usually faster)
```

### SSL Certificate Failed

```bash
# Make sure ports 80 and 443 are open
sudo ufw status

# Make sure no other service is using port 80
sudo lsof -i :80

# DNS must be pointing to your VPS
dig triakshi.tech +short
# Should return: 74.225.172.170
```

### Backend Can't Connect to ML Server

```bash
# Check if ML server is running
docker-compose ps

# Check ML server logs
docker-compose logs ml-server

# Test connectivity
docker-compose exec backend ping ml-server
```

### Gemini API Not Working

```bash
# Check if API key is set
docker-compose exec backend sh -c 'echo $GEMINI_API_KEY'

# Check backend logs
docker-compose logs -f backend

# Test API endpoint
curl -X POST https://api.triakshi.tech/health
```

---

## 📊 Monitoring

### Health Check URLs

- Frontend: https://triakshi.tech
- Backend: https://api.triakshi.tech/health
- ML Server: http://localhost:5000/health (internal only)

### Check Resource Usage

```bash
# Disk space
df -h

# Memory usage
free -h

# Docker resource usage
docker stats

# System load
htop
```

---

## 🔐 Security Best Practices

1. **Change default SSH port:**
```bash
sudo nano /etc/ssh/sshd_config
# Change Port 22 to something else
sudo systemctl restart sshd
```

2. **Disable root login:**
```bash
sudo nano /etc/ssh/sshd_config
# Set: PermitRootLogin no
sudo systemctl restart sshd
```

3. **Keep system updated:**
```bash
sudo apt update && sudo apt upgrade -y
```

4. **Regular backups:**
```bash
# Backup uploads and model
docker cp lung-cancer-backend:/app/uploads ./backup/uploads
docker cp lung-cancer-ml-server:/app/model ./backup/model
```

---

## 📞 Support

If you encounter issues:

1. Check logs: `docker-compose logs -f`
2. Verify DNS: https://dnschecker.org/
3. Check firewall: `sudo ufw status`
4. Test ports: `sudo lsof -i -P -n | grep LISTEN`

---

## ✅ Success Checklist

- [ ] DNS configured in Cloudflare (A records for triakshi.tech, www, api)
- [ ] DNS propagated (verified with dig/dnschecker)
- [ ] VPS accessible via SSH
- [ ] Docker and Docker Compose installed
- [ ] Firewall configured (ports 22, 80, 443)
- [ ] Project uploaded to VPS
- [ ] Environment variables configured
- [ ] Docker containers built
- [ ] Services running (docker-compose ps)
- [ ] HTTP working (curl http://localhost)
- [ ] SSL certificate obtained
- [ ] HTTPS working (https://triakshi.tech)
- [ ] API responding (https://api.triakshi.tech/health)
- [ ] Application functional (test upload)

---

**Your app should now be live at https://triakshi.tech! 🎉**
