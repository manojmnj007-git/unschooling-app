# 🚀 Deployment Guide - Unschooling App

This guide will walk you through deploying your unschooling application to the internet.

## 🌐 Deployment Options

### **Option 1: Render (Recommended - Free & Easy)**

#### **Backend Deployment**
1. **Sign up** at [render.com](https://render.com)
2. **Connect** your GitHub repository
3. **Create New Web Service**
   - **Name**: `unschooling-app-backend`
   - **Repository**: Your unschooling app repo
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `PORT`: `10000`
     - `NODE_ENV`: `production`

#### **Frontend Deployment**
1. **Create New Static Site**
   - **Name**: `unschooling-app-frontend`
   - **Repository**: Your unschooling app repo
   - **Branch**: `main`
   - **Root Directory**: Leave empty
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`

### **Option 2: Railway (Alternative - Free Tier)**

1. **Go to** [railway.app](https://railway.app)
2. **Sign up** with GitHub
3. **New Project** → **Deploy from GitHub repo**
4. **Select** your unschooling app repository
5. **Set environment variables**:
   - `PORT`: `10000`
   - `NODE_ENV`: `production`

### **Option 3: Vercel (Frontend Only - Free)**

1. **Go to** [vercel.com](https://vercel.com)
2. **Import** your GitHub repository
3. **Framework Preset**: Create React App
4. **Build Command**: `npm run build`
5. **Output Directory**: `build`
6. **Deploy**

## 🔧 Pre-Deployment Setup

### **1. Update API URLs**

Before deploying, update the frontend to use production API URLs:

```typescript
// src/pages/ChildPage.tsx
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-backend-url.onrender.com' 
  : 'http://localhost:3001';

// Update axios calls
const response = await axios.post(`${API_BASE_URL}/api/chat/message`, {
  message: userMessage
});
```

### **2. Environment Variables**

Create `.env` files for different environments:

```bash
# .env.production
REACT_APP_API_URL=https://your-backend-url.onrender.com
REACT_APP_ENVIRONMENT=production

# .env.development
REACT_APP_API_URL=http://localhost:3001
REACT_APP_ENVIRONMENT=development
```

### **3. Build Optimization**

```bash
# Frontend
npm run build

# Backend
npm run build  # if you have a build script
```

## 📱 Mobile App Deployment

### **React Native (Future Enhancement)**

1. **Install React Native CLI**
   ```bash
   npm install -g @react-native-community/cli
   ```

2. **Create mobile app**
   ```bash
   npx react-native init UnschoolingAppMobile
   ```

3. **Deploy to stores**
   - **iOS**: App Store Connect
   - **Android**: Google Play Console

## 🔒 Security Considerations

### **Production Security**

1. **HTTPS Only**: Force HTTPS in production
2. **Rate Limiting**: Already implemented in backend
3. **CORS**: Configure for production domains
4. **Environment Variables**: Never commit secrets

### **Environment Variables Example**

```bash
# Backend .env
NODE_ENV=production
PORT=10000
CORS_ORIGIN=https://your-frontend-domain.com
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100

# Frontend .env
REACT_APP_API_URL=https://your-backend-url.com
REACT_APP_GA_TRACKING_ID=your-ga-id
```

## 📊 Monitoring & Analytics

### **Health Checks**

- **Backend**: `/api/health` endpoint
- **Frontend**: Error boundary and logging
- **Uptime**: Use UptimeRobot or similar

### **Performance Monitoring**

- **Frontend**: Lighthouse CI, Web Vitals
- **Backend**: Response time, error rates
- **Database**: Query performance (when added)

## 🚀 Deployment Commands

### **Quick Deploy Script**

Create a `deploy.sh` script:

```bash
#!/bin/bash

echo "🚀 Deploying Unschooling App..."

# Build frontend
echo "📱 Building frontend..."
npm run build

# Build backend (if needed)
echo "🔧 Building backend..."
cd backend
npm run build
cd ..

# Commit changes
echo "💾 Committing changes..."
git add .
git commit -m "Deploy to production"

# Push to GitHub
echo "📤 Pushing to GitHub..."
git push origin main

echo "✅ Deployment initiated!"
echo "🌐 Check your hosting platform for deployment status"
```

### **Make it executable**
```bash
chmod +x deploy.sh
./deploy.sh
```

## 🔄 Continuous Deployment

### **GitHub Actions Workflow**

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: |
        npm install
        cd backend && npm install
    
    - name: Build frontend
      run: npm run build
    
    - name: Deploy to Render
      run: |
        # Add your deployment commands here
        echo "Deploying to Render..."
```

## 🌍 Domain & SSL

### **Custom Domain Setup**

1. **Purchase domain** (Namecheap, GoDaddy, etc.)
2. **Configure DNS** to point to your hosting
3. **Enable SSL** (automatic with most platforms)

### **SSL Configuration**

```bash
# Force HTTPS in production
if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    if (req.header('x-forwarded-proto') !== 'https') {
      res.redirect(`https://${req.header('host')}${req.url}`);
    } else {
      next();
    }
  });
}
```

## 📈 Post-Deployment

### **Testing Checklist**

- [ ] Frontend loads correctly
- [ ] Backend API responds
- [ ] Chatbot works
- [ ] All pages accessible
- [ ] Mobile responsive
- [ ] SSL certificate valid

### **Performance Optimization**

1. **Enable compression** (gzip)
2. **Set cache headers**
3. **Optimize images**
4. **Minimize bundle size**

## 🆘 Troubleshooting

### **Common Issues**

1. **Build failures**: Check Node.js version compatibility
2. **API errors**: Verify environment variables
3. **CORS issues**: Check allowed origins
4. **Performance**: Monitor bundle size and loading times

### **Support Resources**

- **Render Docs**: [docs.render.com](https://docs.render.com)
- **Railway Docs**: [docs.railway.app](https://docs.railway.app)
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)

---

**Happy Deploying! 🚀✨**

