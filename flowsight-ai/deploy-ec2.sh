#!/bin/bash
# Quick deployment script for EC2 with existing infrastructure

set -e

echo "🚀 Flowsight AI - Quick Deploy to EC2"
echo "======================================"
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "⚠️  Git not initialized. Run these commands first:"
    echo ""
    echo "  git init"
    echo "  git add ."
    echo "  git commit -m 'Initial commit'"
    echo "  # Create repo on GitHub, then:"
    echo "  git remote add origin https://github.com/YOUR_USERNAME/flowsight-ai.git"
    echo "  git push -u origin main"
    echo ""
    exit 1
fi

echo "📦 Step 1: Commit and push to GitHub"
echo "Enter commit message (or press Enter for 'Update website'):"
read -r COMMIT_MSG
COMMIT_MSG=${COMMIT_MSG:-"Update website"}

git add .
git commit -m "$COMMIT_MSG" || echo "No changes to commit"
git push

echo ""
echo "✅ Code pushed to GitHub!"
echo ""
echo "📡 Step 2: Deploy to EC2"
echo "Enter your EC2 SSH command (e.g., ssh -i key.pem ubuntu@ip):"
read -r SSH_CMD

echo ""
echo "Running deployment on EC2..."
$SSH_CMD << 'ENDSSH'
cd /var/www/flowsight-ai
echo "📥 Pulling latest code..."
git pull origin main
echo "📦 Installing dependencies..."
npm install
echo "🔨 Building..."
npm run build
echo "🔄 Reloading Nginx..."
sudo systemctl reload nginx
echo "✅ Deployment complete!"
ENDSSH

echo ""
echo "🎉 Done! Your site should be live now!"
echo ""
