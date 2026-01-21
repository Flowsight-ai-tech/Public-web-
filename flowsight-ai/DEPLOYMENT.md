# Deployment Guide - Flowsight AI to AWS EC2

## Quick Deploy (For Existing EC2 with ALB & Domain)

Your setup: EC2 + ALB + Domain already configured, Target Group → Port 80

### Step 1: Push to GitHub

```bash
cd /home/machine2/Documents/AI-DEMO-STARTUP/flowsight-ai

# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit - Flowsight AI website"

# Create GitHub repo (public) and push
# Go to github.com → New Repository → flowsight-ai (public)
git remote add origin https://github.com/YOUR_USERNAME/flowsight-ai.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to EC2

```bash
# SSH into your EC2
ssh -i your-key.pem ubuntu@YOUR_EC2_IP

# Install dependencies (first time only)
sudo apt update
sudo apt install -y nodejs npm nginx

# Clone repo
cd /var/www
sudo git clone https://github.com/YOUR_USERNAME/flowsight-ai.git
cd flowsight-ai

# Build the app
sudo npm install
sudo npm run build

# Configure Nginx
sudo tee /etc/nginx/sites-available/flowsight-ai > /dev/null <<'EOF'
server {
    listen 80;
    server_name _;

    root /var/www/flowsight-ai/dist;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/json;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# Enable site
sudo ln -sf /etc/nginx/sites-available/flowsight-ai /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test and reload Nginx
sudo nginx -t
sudo systemctl reload nginx
```

### Step 3: Verify

Your site should now be live at your domain! 🎉
ALB → Target Group (Port 80) → EC2 Nginx (Port 80) → Your app

---

## Quick Update Script

Create this on your EC2 for easy updates:

```bash
# On EC2, create update script
sudo tee /var/www/update-flowsight.sh > /dev/null <<'EOF'
#!/bin/bash
cd /var/www/flowsight-ai
echo "Pulling latest code..."
git pull origin main
echo "Installing dependencies..."
npm install
echo "Building..."
npm run build
echo "Reloading Nginx..."
systemctl reload nginx
echo "✅ Deployment complete!"
EOF

sudo chmod +x /var/www/update-flowsight.sh
```

When you make changes:
```bash
# 1. On local machine
git add .
git commit -m "Update website"
git push

# 2. On EC2
sudo /var/www/update-flowsight.sh
```

---

**Need help?** Check out these resources:
- [AWS EC2 Documentation](https://docs.aws.amazon.com/ec2/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [Let's Encrypt](https://letsencrypt.org/)
