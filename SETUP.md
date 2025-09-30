# Setup Guide - AI Content Generator

This guide will help you set up and run the AI Content Generator project on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 16 or higher)
  - Download from [nodejs.org](https://nodejs.org/)
  - Verify installation: `node --version`
- **npm** (comes with Node.js)
  - Verify installation: `npm --version`
- **OpenAI API Key**
  - Sign up at [platform.openai.com](https://platform.openai.com/)
  - Create an API key in your account settings

## 🚀 Quick Setup

### Step 1: Clone and Navigate

```bash
# Navigate to the project directory
cd ai-content-generator-demo

# Verify you're in the correct directory
ls
# You should see: package.json, server.js, public/, etc.
```

### Step 2: Install Dependencies

```bash
# Install all required packages
npm install

# This will install:
# - express (web framework)
# - openai (AI API client)
# - cors (cross-origin resource sharing)
# - dotenv (environment variables)
# - body-parser (request parsing)
```

### Step 3: Environment Configuration

```bash
# Copy the example environment file
cp env.example .env

# Edit the .env file with your OpenAI API key
# You can use any text editor (nano, vim, VS Code, etc.)
nano .env
```

**Edit the .env file:**
```env
# OpenAI API Configuration
OPENAI_API_KEY=your_actual_openai_api_key_here

# Server Configuration
PORT=3008
NODE_ENV=development

# Optional: Rate limiting
RATE_LIMIT_REQUESTS_PER_MINUTE=10
```

### Step 4: Start the Application

```bash
# Start the development server
npm run dev

# Or start the production server
npm start
```

### Step 5: Access the Application

Open your web browser and navigate to:
```
http://localhost:3008
```

You should see the AI Content Generator interface!

## 🔧 Detailed Setup Instructions

### Environment Variables Explained

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes | - |
| `PORT` | Server port number | No | 3008 |
| `NODE_ENV` | Environment mode | No | development |
| `RATE_LIMIT_REQUESTS_PER_MINUTE` | API rate limit | No | 10 |

### Getting Your OpenAI API Key

1. **Sign Up**: Go to [platform.openai.com](https://platform.openai.com/)
2. **Create Account**: Sign up or log in
3. **Navigate to API Keys**: Go to API Keys section
4. **Create New Key**: Click "Create new secret key"
5. **Copy Key**: Copy the generated key (starts with `sk-`)
6. **Add to .env**: Paste the key in your `.env` file

**Important**: Keep your API key secure and never commit it to version control!

### Project Structure

```
ai-content-generator-demo/
├── public/
│   └── index.html          # Frontend interface
├── server.js               # Backend server
├── package.json            # Dependencies and scripts
├── env.example             # Environment variables template
├── README.md               # Project documentation
├── PROMPT_ENGINEERING_GUIDE.md  # Technical guide
└── SETUP.md               # This file
```

## 🧪 Testing the Setup

### 1. Health Check

```bash
# Test if the server is running
curl http://localhost:3008/api/health

# Expected response:
# {"status":"healthy","timestamp":"2024-01-01T00:00:00.000Z","version":"1.0.0"}
```

### 2. Test Content Generation

```bash
# Test the API endpoint
curl -X POST http://localhost:3008/api/generate \
  -H "Content-Type: application/json" \
  -d '{
    "contentType": "email",
    "description": "I need an email inviting someone to a meeting",
    "tone": "professional"
  }'
```

### 3. Test the Web Interface

1. Open `http://localhost:3008` in your browser
2. Select "Email" as content type
3. Enter a description
4. Click "Generate Content"
5. Verify content is generated successfully

## 🐛 Troubleshooting

### Common Issues

#### 1. "Module not found" errors

```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

#### 2. "OPENAI_API_KEY is not defined" error

```bash
# Solution: Check your .env file
cat .env
# Make sure OPENAI_API_KEY is set correctly
```

#### 3. "Port 3008 is already in use" error

```bash
# Solution: Change the port in .env file
echo "PORT=3009" >> .env
# Or kill the process using port 3008
lsof -ti:3008 | xargs kill -9
```

#### 4. "Rate limit exceeded" error

```bash
# Solution: Wait a minute or increase rate limit in .env
echo "RATE_LIMIT_REQUESTS_PER_MINUTE=20" >> .env
```

#### 5. "Insufficient quota" error

- Check your OpenAI account billing
- Verify you have credits available
- Check your usage limits

### Debug Mode

Enable debug logging:

```bash
# Set debug environment variable
export DEBUG=*
npm start
```

### Check Logs

```bash
# View server logs
npm start 2>&1 | tee server.log

# Or run in background and check logs
npm start > server.log 2>&1 &
tail -f server.log
```

## 🚀 Production Deployment

### Environment Setup

```bash
# Set production environment
export NODE_ENV=production
export PORT=3008
export OPENAI_API_KEY=your_production_key
```

### Process Management

```bash
# Install PM2 for process management
npm install -g pm2

# Start the application
pm2 start server.js --name "ai-content-generator"

# Monitor the application
pm2 status
pm2 logs ai-content-generator
```

### Reverse Proxy (Nginx)

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3008;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📊 Monitoring and Maintenance

### Health Monitoring

```bash
# Set up health check monitoring
curl -f http://localhost:3008/api/health || echo "Service is down"
```

### Log Rotation

```bash
# Set up log rotation
sudo logrotate -f /etc/logrotate.d/ai-content-generator
```

### Backup

```bash
# Backup important files
tar -czf ai-content-generator-backup-$(date +%Y%m%d).tar.gz \
  server.js package.json .env public/
```

## 🔒 Security Considerations

### API Key Security

- Never commit `.env` files to version control
- Use environment variables in production
- Rotate API keys regularly
- Monitor API usage for anomalies

### Rate Limiting

- Implement appropriate rate limits
- Monitor for abuse patterns
- Consider IP-based limiting
- Add CAPTCHA for suspicious activity

### Input Validation

- Validate all user inputs
- Sanitize content before processing
- Implement proper error handling
- Log security events

## 📈 Performance Optimization

### Caching

```javascript
// Implement Redis caching for frequent requests
const redis = require('redis');
const client = redis.createClient();
```

### Load Balancing

```nginx
upstream ai_content_generator {
    server localhost:3008;
    server localhost:3009;
    server localhost:3010;
}
```

### Database Integration

```javascript
// Add database for content history
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/ai-content-generator');
```

## 🆘 Getting Help

### Documentation

- [README.md](README.md) - Project overview
- [PROMPT_ENGINEERING_GUIDE.md](PROMPT_ENGINEERING_GUIDE.md) - Technical details
- [OpenAI API Documentation](https://platform.openai.com/docs)

### Support

- Check the troubleshooting section above
- Review server logs for error messages
- Verify all prerequisites are installed
- Ensure API key is valid and has credits

### Common Commands

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check if port is in use
lsof -i :3008

# Kill process on port
lsof -ti:3008 | xargs kill -9

# Check environment variables
cat .env

# Test API key
curl -H "Authorization: Bearer $OPENAI_API_KEY" \
  https://api.openai.com/v1/models
```

---

**Note**: This setup guide assumes you're running on a Unix-like system (Linux/macOS). For Windows, use PowerShell or Command Prompt with appropriate commands.



