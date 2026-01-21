#!/bin/bash
# Server setup script - Run this on your EC2 instance

set -e

echo "🔧 Setting up server..."

# Update system
echo "📦 Updating system packages..."
sudo apt update
sudo apt upgrade -y

# Install Nginx
echo "🌐 Installing Nginx..."
sudo apt install nginx -y

# Install Node.js (optional, for future builds on server)
echo "📦 Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Extract deployment files
echo "📂 Extracting files..."
cd /var/www
sudo mkdir -p flowsight-ai
cd flowsight-ai
sudo tar -xzf ~/flowsight-ai-dist.tar.gz

# Configure Nginx
echo "⚙️ Configuring Nginx..."
sudo tee /etc/nginx/sites-available/flowsight-ai > /dev/null <<'EOF'
server {
    listen 80;
    server_name _;

    root /var/www/flowsight-ai/dist;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 10240;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
EOF

# Enable site
sudo ln -sf /etc/nginx/sites-available/flowsight-ai /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test and restart Nginx
echo "🔄 Testing Nginx configuration..."
sudo nginx -t

echo "🔄 Restarting Nginx..."
sudo systemctl restart nginx
sudo systemctl enable nginx

# Setup firewall
echo "🔥 Configuring firewall..."
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw --force enable

echo ""
echo "✅ Server setup complete!"
echo "🌐 Your site should now be accessible at http://$(curl -s ifconfig.me)"
echo ""
echo "Optional: Setup SSL with Let's Encrypt"
echo "Run: sudo apt install certbot python3-certbot-nginx -y"
echo "Then: sudo certbot --nginx -d yourdomain.com"
