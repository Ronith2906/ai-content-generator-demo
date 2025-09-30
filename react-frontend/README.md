# AI Content Generator - React Frontend

A modern React TypeScript frontend for the AI Content Generator, demonstrating advanced prompt engineering and generative AI skills.

## 🚀 Features

- **React 18** with TypeScript for type safety
- **Custom Hooks** for state management and API integration
- **Component Architecture** with reusable, maintainable components
- **Responsive Design** that works on all devices
- **Error Handling** with user-friendly error messages
- **Loading States** with smooth animations
- **Real-time Feedback** for better user experience

## 🛠️ Technical Stack

- **React 18** with TypeScript
- **Custom Hooks** for state management
- **Axios** for API communication
- **CSS3** with modern styling
- **Font Awesome** for icons
- **Responsive Design** with CSS Grid and Flexbox

## 📋 Prerequisites

- Node.js (version 16 or higher)
- Backend API running on port 3008
- OpenAI API key configured in backend

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd react-frontend
npm install
```

### 2. Environment Configuration

```bash
# Copy the example environment file
cp env.example .env

# Edit the .env file if needed
# REACT_APP_API_URL=http://localhost:3008
```

### 3. Start the Development Server

```bash
# Start the React development server
npm start

# The app will open at http://localhost:3000
```

### 4. Start the Backend API

In a separate terminal, start the backend:

```bash
cd .. # Go back to the main project directory
npm start # Start the backend API
```

## 🏗️ Project Structure

```
react-frontend/
├── public/
│   ├── index.html              # HTML template
│   └── favicon.ico             # App icon
├── src/
│   ├── components/             # React components
│   │   ├── ContentForm.tsx     # Content input form
│   │   ├── ContentOutput.tsx   # Generated content display
│   │   └── ErrorAlert.tsx      # Error message component
│   ├── hooks/                  # Custom React hooks
│   │   └── useContentGenerator.ts # Main content generation hook
│   ├── services/               # API services
│   │   └── api.ts              # Axios API client
│   ├── types/                  # TypeScript type definitions
│   │   └── index.ts            # API and component types
│   ├── App.tsx                 # Main App component
│   ├── App.css                 # Main styles
│   ├── index.tsx               # React entry point
│   └── index.css               # Global styles
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

## 🎯 Key Components

### ContentForm Component

Handles user input for content generation:

- **Content Type Selection**: Email, social media, blog post, cover letter
- **Tone Selection**: Professional, casual, friendly, formal, persuasive
- **Platform Selection**: LinkedIn, Twitter, Facebook, Instagram (for social media)
- **Input Validation**: Real-time validation with error messages
- **Form State Management**: Controlled components with React state

### ContentOutput Component

Displays generated content and handles refinement:

- **Content Display**: Formatted output with proper styling
- **Action Buttons**: Refine, regenerate, and copy functionality
- **Metadata Display**: Generation details and timestamps
- **Refinement Interface**: Inline refinement with instructions
- **Loading States**: Smooth loading animations

### useContentGenerator Hook

Custom hook for content generation logic:

- **State Management**: Loading, content, metadata, and error states
- **API Integration**: Content generation and refinement functions
- **Error Handling**: Comprehensive error management
- **Type Safety**: Full TypeScript support

## 🔧 API Integration

### API Client (api.ts)

- **Axios Configuration**: Base URL, timeout, and headers
- **Request/Response Interceptors**: Logging and error handling
- **Type Safety**: Full TypeScript integration
- **Error Handling**: User-friendly error messages

### API Endpoints

- `POST /api/generate` - Generate new content
- `POST /api/refine` - Refine existing content
- `GET /api/health` - Health check

## 🎨 Styling and Design

### CSS Architecture

- **Component-based Styling**: Each component has its own styles
- **CSS Variables**: Consistent color scheme and spacing
- **Responsive Design**: Mobile-first approach with breakpoints
- **Modern CSS**: Flexbox, Grid, and CSS animations

### Design Features

- **Gradient Background**: Modern gradient design
- **Card-based Layout**: Clean, organized interface
- **Smooth Animations**: Loading spinners and transitions
- **Error States**: Clear error messaging and validation
- **Loading States**: User feedback during API calls

## 🧪 Testing

### Manual Testing

1. **Content Generation**: Test all content types and tones
2. **Refinement**: Test content refinement functionality
3. **Error Handling**: Test with invalid inputs and network errors
4. **Responsive Design**: Test on different screen sizes
5. **Loading States**: Verify loading indicators work correctly

### Component Testing

```bash
# Run the test suite
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## 🚀 Building for Production

### Build the Application

```bash
# Create production build
npm run build

# The build folder will contain the production files
```

### Deploy to Production

1. **Build the React app**: `npm run build`
2. **Serve the build folder**: Use a static file server
3. **Configure API URL**: Set `REACT_APP_API_URL` to your production API
4. **Deploy**: Upload to your hosting platform

## 🔧 Development Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App (not recommended)
npm run eject
```

## 📱 Responsive Design

The application is fully responsive and works on:

- **Desktop**: Full two-column layout
- **Tablet**: Responsive grid with adjusted spacing
- **Mobile**: Single-column layout with touch-friendly buttons

## 🎯 Key Features Demonstrated

### React Best Practices

- **Functional Components**: Modern React with hooks
- **TypeScript**: Full type safety throughout
- **Custom Hooks**: Reusable state management logic
- **Component Composition**: Modular, reusable components
- **Error Boundaries**: Graceful error handling

### User Experience

- **Loading States**: Clear feedback during API calls
- **Error Handling**: User-friendly error messages
- **Form Validation**: Real-time input validation
- **Responsive Design**: Works on all devices
- **Accessibility**: Keyboard navigation and screen reader support

### Code Quality

- **TypeScript**: Compile-time type checking
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting
- **Component Architecture**: Clean, maintainable code
- **Documentation**: Comprehensive inline documentation

## 🔗 Integration with Backend

The React frontend integrates seamlessly with the Node.js backend:

1. **API Communication**: Axios for HTTP requests
2. **Error Handling**: Consistent error handling across frontend and backend
3. **Type Safety**: Shared TypeScript types
4. **Environment Configuration**: Configurable API endpoints

## 🎉 Conclusion

This React frontend demonstrates:

- **Modern React Development**: Hooks, TypeScript, and best practices
- **Component Architecture**: Reusable, maintainable components
- **API Integration**: Professional-grade API client
- **User Experience**: Intuitive interface with real-time feedback
- **Code Quality**: Clean, type-safe, and well-documented code

The application showcases advanced React development skills while providing a seamless user experience for AI content generation.

---

**Ready to run?** Start the backend with `npm start` in the main directory, then run `npm start` in the `react-frontend` directory to see the React app in action!