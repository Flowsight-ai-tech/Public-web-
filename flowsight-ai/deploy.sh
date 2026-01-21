#!/bin/bash
# Deploy script for Flowsight AI to AWS EC2

echo "🚀 Building Flowsight AI..."
npm run build

echo "📦 Creating deployment package..."
tar -czf flowsight-ai-dist.tar.gz dist/

echo "✅ Build complete! Upload flowsight-ai-dist.tar.gz to your EC2 instance"
echo ""
echo "Next steps:"
echo "1. scp flowsight-ai-dist.tar.gz ubuntu@YOUR_EC2_IP:~/"
echo "2. SSH into EC2: ssh ubuntu@YOUR_EC2_IP"
echo "3. Run: sudo bash setup-server.sh"
