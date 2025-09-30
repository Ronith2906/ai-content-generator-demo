# AI Content Generator - React & Node.js Demo

A comprehensive demonstration of prompt engineering and generative AI skills, featuring a modern React TypeScript frontend with a Node.js backend API.

## 🚀 Live Demo

- **Frontend**: React TypeScript application with dark theme
- **Backend**: Node.js API with OpenAI GPT-4 integration
- **Features**: Multi-format content generation, real-time refinement, professional UI

## 🎯 Project Overview

This project showcases advanced prompt engineering techniques and full-stack development skills by creating an AI-powered content generation tool that can produce:

- **Professional Emails** with subject lines and proper formatting
- **Social Media Posts** optimized for different platforms (LinkedIn, Twitter, Facebook, Instagram)
- **Blog Posts** with SEO-friendly structure and engaging content
- **Cover Letters** tailored for specific job applications

## ✨ Key Features

### 🎨 Modern User Interface
- **Dark Theme**: Professional dark mode with gradient backgrounds
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Real-time Feedback**: Loading states, error handling, and success messages
- **Intuitive UX**: Clean, modern interface with smooth animations

### 🤖 AI-Powered Content Generation
- **Multi-Format Support**: Emails, social media, blog posts, cover letters
- **Tone Customization**: Professional, casual, friendly, formal, persuasive
- **Platform-Specific**: Optimized content for different social media platforms
- **Context Awareness**: Incorporates additional user requirements

### 🔄 Advanced Content Refinement
- **Iterative Improvement**: Two-stage generation process
- **User-Guided Refinement**: Specific instructions for content modification
- **Preserved Context**: Maintains original requirements during refinement
- **Real-time Updates**: Instant content improvement

### 🛠️ Technical Excellence
- **TypeScript**: Full type safety throughout the application
- **React Hooks**: Custom hooks for state management and API integration
- **Error Handling**: Comprehensive error management and user feedback
- **API Design**: RESTful API with proper validation and rate limiting

## 🏗️ Technical Architecture

### Frontend (React + TypeScript)
```
react-frontend/
├── src/
│   ├── components/          # React components
│   │   ├── ContentForm.tsx     # Content input form
│   │   ├── ContentOutput.tsx   # Generated content display
│   │   └── ErrorAlert.tsx      # Error handling component
│   ├── hooks/               # Custom React hooks
│   │   └── useContentGenerator.ts # Main content generation logic
│   ├── services/            # API services
│   │   └── api.ts              # Axios API client
│   ├── types/               # TypeScript definitions
│   │   └── index.ts            # API and component types
│   └── App.tsx              # Main application component
```

### Backend (Node.js + Express)
```
├── server.js                # Main server file
├── package.json             # Dependencies and scripts
├── .env.example             # Environment configuration
└── public/                  # Static files (if needed)
```

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- OpenAI API key
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ai-content-generator-demo.git
   cd ai-content-generator-demo
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd react-frontend
   npm install
   cd ..
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and add your OpenAI API key
   ```

5. **Start the application**
   
   **Terminal 1 (Backend):**
   ```bash
   node server.js
   ```
   
   **Terminal 2 (Frontend):**
   ```bash
   cd react-frontend
   npm start
   ```

6. **Open your browser**
   - Navigate to `http://localhost:3000`
   - The React app will connect to the backend API automatically

## 🔧 Configuration

### Environment Variables

**Backend (.env):**
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3009
NODE_ENV=development
RATE_LIMIT_REQUESTS_PER_MINUTE=10
```

**Frontend (.env):**
```env
REACT_APP_API_URL=http://localhost:3009
REACT_APP_DEBUG=false
```

## 📚 API Documentation

### Endpoints

#### POST /api/generate
Generate new content based on user requirements.

**Request Body:**
```json
{
  "contentType": "email",
  "description": "I need an email inviting someone to a meeting",
  "tone": "professional",
  "platform": "LinkedIn",
  "additionalContext": "The meeting is about project planning"
}
```

**Response:**
```json
{
  "success": true,
  "content": "Generated content here...",
  "generationId": "1234567890",
  "metadata": {
    "contentType": "email",
    "tone": "professional",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "model": "gpt-4"
  }
}
```

#### POST /api/refine
Refine existing content based on user instructions.

**Request Body:**
```json
{
  "content": "Original content here...",
  "refinementInstructions": "Make it shorter and more casual",
  "contentType": "email"
}
```

#### GET /api/health
Health check endpoint for monitoring.

## 🎯 Prompt Engineering Techniques

### Template-Based System
The application uses structured prompt templates for different content types:

```javascript
const PROMPT_TEMPLATES = {
  email: {
    system: "You are a professional email writing assistant...",
    user: "Write a {tone} email about: {description}..."
  },
  social_media: {
    system: "You are a social media content creator...",
    user: "Create a {platform} post about: {description}..."
  }
};
```

### Dynamic Prompt Construction
- **Parameterization**: Dynamic tone, platform, and context insertion
- **Context Integration**: Seamless additional context incorporation
- **Iterative Refinement**: Two-stage generation with user feedback

### Best Practices Implemented
- **Clear Role Definition**: Specific AI personas for different content types
- **Structured Prompts**: Consistent format across all content types
- **Error Handling**: Graceful failure management
- **Rate Limiting**: API abuse prevention

## 🧪 Testing

### Manual Testing
1. Test all content types with various descriptions
2. Verify tone selection works correctly
3. Test refinement functionality with different instructions
4. Check error handling with invalid inputs
5. Test responsive design on different screen sizes

### API Testing
```bash
# Test content generation
curl -X POST http://localhost:3009/api/generate \
  -H "Content-Type: application/json" \
  -d '{"contentType":"email","description":"Test email","tone":"professional"}'

# Test health endpoint
curl http://localhost:3009/api/health
```

## 🚀 Deployment

### Production Build
```bash
# Build React app
cd react-frontend
npm run build

# Start production server
cd ..
NODE_ENV=production node server.js
```

### Environment Setup
- Set `NODE_ENV=production`
- Configure production OpenAI API key
- Set up proper logging and monitoring
- Configure reverse proxy (nginx)

## 📊 Performance Features

- **Rate Limiting**: Configurable API request limits
- **Error Recovery**: Graceful handling of API failures
- **Loading States**: User feedback during content generation
- **Caching**: Efficient API usage and response handling

## 🔒 Security Features

- **Input Validation**: Server-side validation of all inputs
- **API Key Protection**: Secure environment variable management
- **Rate Limiting**: Protection against API abuse
- **Error Sanitization**: Safe error messages without sensitive data

## 🎨 UI/UX Features

- **Dark Theme**: Professional, modern appearance
- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Loading spinners and transitions
- **Accessibility**: Keyboard navigation and screen reader support
- **Real-time Feedback**: Immediate user feedback for all actions

## 🛠️ Development Scripts

```bash
# Backend
npm start          # Start development server
npm run dev        # Start with nodemon (if configured)

# Frontend
cd react-frontend
npm start          # Start React development server
npm run build      # Create production build
npm test           # Run test suite
```

## 📈 Future Enhancements

- **Content Templates**: Pre-built templates for common use cases
- **Batch Processing**: Generate multiple content pieces at once
- **Content History**: Save and manage generated content
- **Export Options**: PDF, Word, or other format exports
- **User Authentication**: User accounts and content management
- **Analytics**: Track usage and popular content types

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenAI** for providing the GPT-4 API
- **React Team** for the excellent framework
- **Express.js Community** for the robust backend framework
- **Font Awesome** for the beautiful icons

## 📞 Contact

- **GitHub**: [@your-username](https://github.com/your-username)
- **LinkedIn**: [Your LinkedIn Profile](https://linkedin.com/in/your-profile)
- **Email**: your.email@example.com

---

**Built with ❤️ using React, TypeScript, Node.js, and OpenAI GPT-4**