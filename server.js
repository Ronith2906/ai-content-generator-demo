const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 3009;

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Rate limiting (simple in-memory store)
const requestCounts = new Map();
const RATE_LIMIT = parseInt(process.env.RATE_LIMIT_REQUESTS_PER_MINUTE) || 10;

const rateLimit = (req, res, next) => {
  const clientId = req.ip;
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  
  if (!requestCounts.has(clientId)) {
    requestCounts.set(clientId, { count: 1, resetTime: now + windowMs });
    return next();
  }
  
  const clientData = requestCounts.get(clientId);
  
  if (now > clientData.resetTime) {
    clientData.count = 1;
    clientData.resetTime = now + windowMs;
    return next();
  }
  
  if (clientData.count >= RATE_LIMIT) {
    return res.status(429).json({ 
      error: 'Too many requests. Please try again later.',
      retryAfter: Math.ceil((clientData.resetTime - now) / 1000)
    });
  }
  
  clientData.count++;
  next();
};

// Prompt engineering templates
const PROMPT_TEMPLATES = {
  email: {
    system: "You are a professional email writing assistant. Generate clear, concise, and professional emails based on user requirements.",
    user: "Write a {tone} email about: {description}. Include a clear subject line and proper email structure."
  },
  social_media: {
    system: "You are a social media content creator. Generate engaging posts that are appropriate for the specified platform.",
    user: "Create a {platform} post about: {description}. Make it {tone} and include relevant hashtags."
  },
  blog_post: {
    system: "You are a professional blog writer. Create well-structured, informative blog content.",
    user: "Write a blog post about: {description}. Use a {tone} tone and include an engaging title and conclusion."
  },
  cover_letter: {
    system: "You are a career advisor. Write compelling cover letters that highlight relevant skills and experience.",
    user: "Write a cover letter for: {description}. Make it {tone} and professional."
  }
};

// API Routes
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.post('/api/generate', rateLimit, async (req, res) => {
  try {
    const { contentType, description, tone = 'professional', platform, additionalContext } = req.body;
    
    if (!contentType || !description) {
      return res.status(400).json({ 
        error: 'Content type and description are required' 
      });
    }

    const template = PROMPT_TEMPLATES[contentType];
    if (!template) {
      return res.status(400).json({ 
        error: 'Invalid content type. Supported types: email, social_media, blog_post, cover_letter' 
      });
    }

    // Build the prompt with context
    let prompt = template.user
      .replace('{tone}', tone)
      .replace('{description}', description);
    
    if (platform && contentType === 'social_media') {
      prompt = prompt.replace('{platform}', platform);
    }
    
    if (additionalContext) {
      prompt += `\n\nAdditional context: ${additionalContext}`;
    }

    // Generate content using OpenAI
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: template.system },
        { role: "user", content: prompt }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const generatedContent = completion.choices[0].message.content;
    
    // Store the generation for potential refinement
    const generationId = Date.now().toString();
    
    res.json({
      success: true,
      content: generatedContent,
      generationId,
      metadata: {
        contentType,
        tone,
        platform,
        timestamp: new Date().toISOString(),
        model: 'gpt-4'
      }
    });

  } catch (error) {
    console.error('Generation error:', error);
    
    if (error.code === 'insufficient_quota') {
      return res.status(402).json({ 
        error: 'API quota exceeded. Please check your OpenAI account.' 
      });
    }
    
    res.status(500).json({ 
      error: 'Failed to generate content. Please try again.' 
    });
  }
});

app.post('/api/refine', rateLimit, async (req, res) => {
  try {
    const { content, refinementInstructions, contentType } = req.body;
    
    if (!content || !refinementInstructions) {
      return res.status(400).json({ 
        error: 'Content and refinement instructions are required' 
      });
    }

    const systemPrompt = PROMPT_TEMPLATES[contentType]?.system || 
      "You are a professional content editor. Refine the provided content according to the user's instructions.";

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { 
          role: "user", 
          content: `Please refine this content:\n\n${content}\n\nRefinement instructions: ${refinementInstructions}` 
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const refinedContent = completion.choices[0].message.content;
    
    res.json({
      success: true,
      content: refinedContent,
      metadata: {
        originalContent: content,
        refinementInstructions,
        timestamp: new Date().toISOString(),
        model: 'gpt-4'
      }
    });

  } catch (error) {
    console.error('Refinement error:', error);
    res.status(500).json({ 
      error: 'Failed to refine content. Please try again.' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!' 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found' 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 AI Content Generator running on port ${PORT}`);
  console.log(`📝 Visit http://localhost:${PORT} to use the application`);
  console.log(`🔑 Make sure to set your OPENAI_API_KEY in the .env file`);
});

module.exports = app;
