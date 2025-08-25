#!/bin/bash

echo "🚀 Unschooling App Deployment Script"
echo "====================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "Please run this script from the project root directory"
    exit 1
fi

print_status "Starting deployment process..."

# Step 1: Install dependencies
echo "📦 Installing frontend dependencies..."
if npm install; then
    print_status "Frontend dependencies installed"
else
    print_error "Failed to install frontend dependencies"
    exit 1
fi

echo "📦 Installing backend dependencies..."
if cd backend && npm install && cd ..; then
    print_status "Backend dependencies installed"
else
    print_error "Failed to install backend dependencies"
    exit 1
fi

# Step 2: Build frontend
echo "🏗️  Building frontend..."
if npm run build; then
    print_status "Frontend built successfully"
else
    print_error "Frontend build failed"
    exit 1
fi

# Step 3: Git operations
echo "💾 Checking git status..."
if git status --porcelain | grep -q .; then
    echo "📝 Changes detected, committing..."
    git add .
    git commit -m "🚀 Deploy to production - $(date)"
    
    echo "📤 Pushing to GitHub..."
    if git push origin main; then
        print_status "Code pushed to GitHub successfully"
    else
        print_warning "Failed to push to GitHub. You may need to set up the remote origin."
        echo "To set up remote origin, run:"
        echo "git remote add origin https://github.com/YOUR_USERNAME/unschooling-app.git"
    fi
else
    print_status "No changes to commit"
fi

# Step 4: Deployment instructions
echo ""
echo "🎯 Next Steps for Deployment:"
echo "=============================="
echo ""
echo "1. 🌐 Create GitHub Repository:"
echo "   - Go to https://github.com/new"
echo "   - Name: unschooling-app"
echo "   - Description: Child-led learning platform with AI chatbot"
echo "   - Make it public or private as you prefer"
echo ""
echo "2. 🔗 Connect to GitHub:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/unschooling-app.git"
echo "   git push -u origin main"
echo ""
echo "3. 🚀 Deploy to Render (Recommended):"
echo "   - Sign up at https://render.com"
echo "   - Connect your GitHub repository"
echo "   - Create Web Service for backend"
echo "   - Create Static Site for frontend"
echo ""
echo "4. 📱 Deploy to Vercel (Alternative):"
echo "   - Go to https://vercel.com"
echo "   - Import your GitHub repository"
echo "   - Deploy automatically"
echo ""
echo "📚 See DEPLOYMENT.md for detailed instructions"
echo ""

print_status "Deployment script completed!"
print_status "Your app is ready to be deployed to the internet! 🌍"

