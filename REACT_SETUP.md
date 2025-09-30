# React Frontend Setup Guide

This guide will help you set up and run the React frontend for the AI Content Generator.

## 🚀 Quick Start

### 1. Start the Backend API

First, start the backend API server:

```bash
# In the main project directory
cd ai-content-generator-demo
npm start
```

The backend will run on `http://localhost:3008`

### 2. Start the React Frontend

In a new terminal, start the React development server:

```bash
# Navigate to the React frontend directory
cd ai-content-generator-demo/react-frontend

# Install dependencies (if not already done)
npm install

# Start the development server
npm start
```

The React app will open at `http://localhost:3000`

## 🏗️ Project Structure

```
ai-content-generator-demo/
├── react-frontend/              # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── hooks/               # Custom hooks
│   │   ├── services/            # API services
│   │   ├── types/               # TypeScript types
│   │   └── App.tsx              # Main app component
│   ├── package.json
│   └── README.md
├── server.js                    # Backend API
├── public/                      # Backend static files
└── README.md                    # Main project documentation
```

## 🔧 Development Workflow

### 1. Backend Development

```bash
# Start backend with auto-reload
cd ai-content-generator-demo
npm run dev

# Or start normally
npm start
```

### 2. Frontend Development

```bash
# Start React development server
cd ai-content-generator-demo/react-frontend
npm start
```

### 3. Full Stack Development

Run both servers simultaneously:

**Terminal 1 (Backend):**
```bash
cd ai-content-generator-demo
npm start
```

**Terminal 2 (Frontend):**
```bash
cd ai-content-generator-demo/react-frontend
npm start
```

## 🎯 Key Features

### React Components

1. **ContentForm**: Input form for content generation
2. **ContentOutput**: Display generated content with actions
3. **ErrorAlert**: Error message display
4. **App**: Main application component

### Custom Hooks

1. **useContentGenerator**: Main hook for content generation logic
   - State management for loading, content, metadata, errors
   - API integration functions
   - Error handling

### API Integration

1. **api.ts**: Axios-based API client
   - Request/response interceptors
   - Error handling
   - Type safety

### TypeScript Types

1. **ContentGenerationRequest**: Input for content generation
2. **ContentGenerationResponse**: API response structure
3. **RefinementRequest/Response**: Content refinement types
4. **ContentType, Tone, Platform**: Enums for form options

## 🧪 Testing the Application

### 1. Manual Testing

1. **Open the app**: Visit `http://localhost:3000`
2. **Test content generation**:
   - Select "Email" as content type
   - Enter a description
   - Choose a tone
   - Click "Generate Content"
3. **Test refinement**:
   - Click "Refine" button
   - Enter refinement instructions
   - Click "Apply Refinement"
4. **Test error handling**:
   - Try generating without filling required fields
   - Test with invalid inputs

### 2. API Testing

```bash
# Test backend health
curl http://localhost:3008/api/health

# Test content generation
curl -X POST http://localhost:3008/api/generate \
  -H "Content-Type: application/json" \
  -d '{"contentType":"email","description":"Test email","tone":"professional"}'
```

## 🔧 Configuration

### Environment Variables

**Backend (.env):**
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3008
NODE_ENV=development
```

**Frontend (.env):**
```env
REACT_APP_API_URL=http://localhost:3008
REACT_APP_DEBUG=false
```

### API Configuration

The React app connects to the backend via the `REACT_APP_API_URL` environment variable. By default, it points to `http://localhost:3008`.

## 🚀 Production Deployment

### 1. Build the React App

```bash
cd ai-content-generator-demo/react-frontend
npm run build
```

### 2. Serve the Build

The `build` folder contains the production-ready React app. You can serve it using:

- **Express.js**: Serve from the backend's public folder
- **Nginx**: Static file serving
- **CDN**: Upload to a content delivery network
- **Vercel/Netlify**: Deploy directly from Git

### 3. Backend Integration

To serve the React app from the backend:

```bash
# Copy build files to backend public directory
cp -r react-frontend/build/* public/

# Start the backend
npm start
```

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend is running on port 3008
   - Check CORS configuration in server.js

2. **API Connection Issues**
   - Verify `REACT_APP_API_URL` is correct
   - Check if backend is running
   - Test API endpoints directly

3. **Build Issues**
   - Clear node_modules and reinstall
   - Check TypeScript errors
   - Verify all dependencies are installed

4. **Port Conflicts**
   - React default port: 3000
   - Backend port: 3008
   - Change ports in package.json if needed

### Debug Mode

Enable debug logging:

```bash
# Set debug environment variable
REACT_APP_DEBUG=true npm start
```

## 📱 Responsive Design

The React app is fully responsive:

- **Desktop**: Two-column layout
- **Tablet**: Adjusted spacing and layout
- **Mobile**: Single-column layout with touch-friendly buttons

## 🎨 Styling

The app uses modern CSS with:

- **CSS Grid**: Layout system
- **Flexbox**: Component alignment
- **CSS Variables**: Consistent theming
- **Responsive Design**: Mobile-first approach
- **Animations**: Smooth transitions and loading states

## 🔗 Integration Points

### Backend API

- **Content Generation**: `POST /api/generate`
- **Content Refinement**: `POST /api/refine`
- **Health Check**: `GET /api/health`

### Frontend Components

- **ContentForm**: Handles user input
- **ContentOutput**: Displays results
- **useContentGenerator**: Manages state and API calls

## 🎯 Development Tips

1. **Hot Reload**: React development server supports hot reloading
2. **TypeScript**: Use TypeScript for better development experience
3. **Component Structure**: Keep components small and focused
4. **State Management**: Use custom hooks for complex state logic
5. **Error Handling**: Implement comprehensive error handling

## 🚀 Next Steps

1. **Add Testing**: Implement unit and integration tests
2. **Add Routing**: Use React Router for multiple pages
3. **Add State Management**: Use Redux or Zustand for complex state
4. **Add PWA Features**: Make it a Progressive Web App
5. **Add Authentication**: Implement user authentication
6. **Add Content History**: Save and manage generated content

---

**Ready to develop?** Start both servers and begin building your AI Content Generator with React!



