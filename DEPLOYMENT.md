# Deployment Guide - AI Content Generator Demo

This guide covers various deployment options for the AI Content Generator Demo application.

## 🚀 Quick Deploy Options

### 1. Heroku Deployment

#### Prerequisites
- Heroku CLI installed
- Git repository
- Heroku account

#### Steps
1. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

2. **Set Environment Variables**
   ```bash
   heroku config:set OPENAI_API_KEY=your_openai_api_key
   heroku config:set NODE_ENV=production
   heroku config:set PORT=3009
   ```

3. **Deploy Backend**
   ```bash
   git push heroku main
   ```

4. **Deploy Frontend**
   - Build React app: `cd react-frontend && npm run build`
   - Copy build files to public directory
   - Commit and push changes

#### Heroku Configuration
```json
{
  "engines": {
    "node": "16.x"
  },
  "scripts": {
    "start": "node server.js",
    "build": "cd react-frontend && npm install && npm run build"
  }
}
```

### 2. Vercel Deployment

#### Frontend (React App)
1. **Connect Repository**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Import your GitHub repository
   - Set root directory to `react-frontend`

2. **Environment Variables**
   ```
   REACT_APP_API_URL=https://your-backend-url.herokuapp.com
   ```

3. **Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `build`

#### Backend (API)
1. **Deploy to Vercel**
   - Create `vercel.json` in root directory
   - Deploy API functions

2. **vercel.json Configuration**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "server.js"
       }
     ]
   }
   ```

### 3. Netlify Deployment

#### Frontend
1. **Connect Repository**
   - Go to [Netlify Dashboard](https://app.netlify.com)
   - Connect GitHub repository
   - Set build directory to `react-frontend`

2. **Build Settings**
   - Build Command: `cd react-frontend && npm run build`
   - Publish Directory: `react-frontend/build`

3. **Environment Variables**
   ```
   REACT_APP_API_URL=https://your-backend-url.herokuapp.com
   ```

#### Backend
- Deploy backend separately (Heroku, Railway, etc.)
- Update frontend environment variables

### 4. Railway Deployment

#### Full Stack Deployment
1. **Connect Repository**
   - Go to [Railway](https://railway.app)
   - Connect GitHub repository

2. **Configure Services**
   - Backend service: Root directory
   - Frontend service: `react-frontend` directory

3. **Environment Variables**
   ```
   OPENAI_API_KEY=your_openai_api_key
   NODE_ENV=production
   REACT_APP_API_URL=https://your-backend-url.railway.app
   ```

## 🐳 Docker Deployment

### Dockerfile (Backend)
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3009

CMD ["node", "server.js"]
```

### Dockerfile (Frontend)
```dockerfile
FROM node:16-alpine as build

WORKDIR /app
COPY react-frontend/package*.json ./
RUN npm ci
COPY react-frontend/ .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: .
    ports:
      - "3009:3009"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
      - NODE_ENV=production
    restart: unless-stopped

  frontend:
    build:
      context: .
      dockerfile: react-frontend/Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped
```

## ☁️ Cloud Platform Deployment

### AWS Deployment

#### Backend (EC2/Elastic Beanstalk)
1. **Create EC2 Instance**
   - Choose Ubuntu 20.04 LTS
   - Configure security groups (port 3009)

2. **Deploy Application**
   ```bash
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Clone repository
   git clone https://github.com/your-username/ai-content-generator-demo.git
   cd ai-content-generator-demo

   # Install dependencies
   npm install

   # Set environment variables
   export OPENAI_API_KEY=your_openai_api_key
   export NODE_ENV=production

   # Start application
   npm start
   ```

3. **Configure PM2**
   ```bash
   npm install -g pm2
   pm2 start server.js --name "ai-content-generator"
   pm2 startup
   pm2 save
   ```

#### Frontend (S3 + CloudFront)
1. **Build React App**
   ```bash
   cd react-frontend
   npm run build
   ```

2. **Upload to S3**
   - Create S3 bucket
   - Upload build files
   - Configure static website hosting

3. **Configure CloudFront**
   - Create CloudFront distribution
   - Set S3 as origin
   - Configure custom domain

### Google Cloud Platform

#### Backend (Cloud Run)
1. **Create Dockerfile**
   ```dockerfile
   FROM node:16-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   EXPOSE 3009
   CMD ["node", "server.js"]
   ```

2. **Deploy to Cloud Run**
   ```bash
   gcloud run deploy --source . --platform managed --region us-central1
   ```

#### Frontend (Firebase Hosting)
1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```

3. **Build and Deploy**
   ```bash
   cd react-frontend
   npm run build
   firebase deploy
   ```

## 🔧 Production Configuration

### Environment Variables
```env
# Production Environment
NODE_ENV=production
PORT=3009
OPENAI_API_KEY=your_production_openai_api_key
RATE_LIMIT_REQUESTS_PER_MINUTE=100

# Frontend
REACT_APP_API_URL=https://your-backend-domain.com
REACT_APP_DEBUG=false
```

### Security Considerations
- Use HTTPS in production
- Set up proper CORS configuration
- Implement rate limiting
- Use environment variables for secrets
- Set up monitoring and logging
- Configure proper error handling

### Performance Optimization
- Enable gzip compression
- Set up CDN for static assets
- Implement caching strategies
- Monitor API usage and costs
- Set up health checks

## 📊 Monitoring and Logging

### Health Checks
```javascript
// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version,
    uptime: process.uptime()
  });
});
```

### Logging
```javascript
// Winston logging
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions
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
        node-version: '16'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm test
      
    - name: Build frontend
      run: cd react-frontend && npm run build
      
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: "your-app-name"
        heroku_email: "your-email@example.com"
```

## 🚀 Quick Start Commands

### Local Development
```bash
# Install dependencies
npm run install-deps

# Start backend
npm run start:backend

# Start frontend (in another terminal)
npm run start:frontend
```

### Production Build
```bash
# Build frontend
npm run build:frontend

# Start production server
NODE_ENV=production npm start
```

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up --build

# Or run individual services
docker build -t ai-content-generator .
docker run -p 3009:3009 -e OPENAI_API_KEY=your_key ai-content-generator
```

## 📝 Deployment Checklist

- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Error handling configured
- [ ] Logging set up
- [ ] Health checks working
- [ ] Monitoring configured
- [ ] Backup strategy in place
- [ ] Security headers set
- [ ] Performance optimized
- [ ] Documentation updated

---

**Ready to deploy?** Choose your preferred platform and follow the steps above! 🚀
