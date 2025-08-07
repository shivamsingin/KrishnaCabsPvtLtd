#!/bin/bash

# Krishna Rides Deployment Script
# This script helps deploy the application to various platforms

set -e  # Exit on any error

echo "🚀 Krishna Rides Deployment Script"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from example..."
    if [ -f env.example ]; then
        cp env.example .env
        echo "📝 Please update .env file with your production values"
    else
        echo "❌ env.example file not found. Please create .env file manually."
        exit 1
    fi
fi

# Build the application
echo "🔨 Building application..."
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "❌ Build failed. dist directory not found."
    exit 1
fi

echo "✅ Build completed successfully!"

# Test the application
echo "🧪 Testing application..."
npm start &
APP_PID=$!

# Wait for app to start
sleep 5

# Test health endpoint
if curl -f http://localhost:5000/api/health > /dev/null 2>&1; then
    echo "✅ Health check passed"
else
    echo "❌ Health check failed"
    kill $APP_PID 2>/dev/null || true
    exit 1
fi

# Stop the test server
kill $APP_PID 2>/dev/null || true

echo ""
echo "🎉 Application is ready for deployment!"
echo ""
echo "Next steps:"
echo "1. Set up your hosting platform (Vercel, Railway, Heroku, etc.)"
echo "2. Configure environment variables"
echo "3. Set up database (PostgreSQL)"
echo "4. Configure email service (SendGrid)"
echo "5. Deploy using your chosen platform"
echo ""
echo "For detailed instructions, see DEPLOYMENT-CHECKLIST.md" 