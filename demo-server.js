const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3009;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Demo content generation (without OpenAI API)
const DEMO_CONTENT = {
  email: {
    professional: `Subject: Meeting Invitation - Project Planning

Dear [Name],

I hope this email finds you well. I would like to invite you to a meeting to discuss our upcoming project planning session.

Meeting Details:
- Date: [Date]
- Time: [Time]
- Location: [Location/Video Call Link]
- Duration: Approximately 1 hour

Agenda:
- Project overview and objectives
- Timeline and milestones
- Resource allocation
- Q&A session

Please let me know if this time works for you or if you need to reschedule. I look forward to our discussion.

Best regards,
[Your Name]`,
    casual: `Hey [Name]!

Hope you're doing great! I wanted to reach out about getting together to chat about our project planning.

Here's what I'm thinking:
- When: [Date] at [Time]
- Where: [Location or video call]
- How long: About an hour

We'll go over the project details, timeline, and make sure we're all on the same page. Let me know if that works for you!

Talk soon,
[Your Name]`
  },
  social_media: {
    LinkedIn: `🚀 Excited to share my thoughts on the future of AI in software development!

The landscape is evolving rapidly, and I believe we're at a pivotal moment where AI tools are becoming essential for developers, not just nice-to-have additions.

Key trends I'm seeing:
✅ AI-assisted coding is improving productivity
✅ Automated testing and debugging are becoming more sophisticated
✅ Natural language interfaces are making development more accessible

What's your experience with AI in your development workflow? I'd love to hear your thoughts!

#AI #SoftwareDevelopment #TechInnovation #FutureOfWork`,
    Twitter: `🤖 AI in software dev is changing everything!

From code completion to automated testing, AI tools are becoming essential for developers. 

What's your favorite AI coding assistant? 

#AI #Coding #Tech #SoftwareDev`
  },
  blog_post: `# The Future of AI in Software Development: A Developer's Perspective

## Introduction

The software development landscape is undergoing a revolutionary transformation, driven by the rapid advancement of artificial intelligence technologies. As developers, we're witnessing firsthand how AI tools are reshaping our workflows, enhancing productivity, and opening new possibilities for innovation.

## The Current State of AI in Development

### AI-Assisted Coding
Modern AI coding assistants have evolved from simple autocomplete features to sophisticated tools that can understand context, suggest entire functions, and even debug code. These tools are becoming indispensable for developers at all skill levels.

### Automated Testing and Quality Assurance
AI is revolutionizing how we approach testing, with intelligent systems that can generate test cases, identify potential bugs, and optimize test coverage automatically.

## Looking Ahead

The future of software development with AI looks incredibly promising. We're moving toward a world where developers can focus more on creative problem-solving and high-level architecture, while AI handles routine coding tasks and optimization.

## Conclusion

As we embrace these AI tools, it's important to remember that they are here to augment our capabilities, not replace our creativity and problem-solving skills. The future belongs to developers who can effectively collaborate with AI to build amazing software.

What are your thoughts on AI in software development? I'd love to hear your experiences and predictions!`,
  cover_letter: `[Your Name]
[Your Address]
[Your Email]
[Your Phone Number]
[Date]

Hiring Manager
[Company Name]
[Company Address]

Dear Hiring Manager,

I am writing to express my strong interest in the Senior Software Engineer position at [Company Name]. With over 5 years of experience in full-stack development and a passion for creating innovative solutions, I am excited about the opportunity to contribute to your team's success.

## Why I'm a Great Fit

My experience spans the entire development lifecycle, from initial concept to deployment and maintenance. I have extensive experience with:

- **Frontend Development**: React, TypeScript, and modern JavaScript frameworks
- **Backend Development**: Node.js, Python, and cloud platforms
- **Database Management**: SQL and NoSQL databases
- **DevOps**: CI/CD pipelines and cloud deployment

## Key Achievements

- Led the development of a scalable web application that serves over 10,000 users
- Implemented automated testing strategies that reduced bug reports by 40%
- Mentored junior developers and established coding best practices
- Collaborated with cross-functional teams to deliver projects on time and within budget

## What I Bring to [Company Name]

I am particularly drawn to [Company Name] because of your commitment to innovation and cutting-edge technology. I believe my technical skills, combined with my passion for continuous learning and team collaboration, would make me a valuable addition to your engineering team.

I am excited about the opportunity to discuss how my experience and enthusiasm can contribute to your team's continued success. Thank you for considering my application.

Sincerely,
[Your Name]`
};

// API Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'AI Content Generator Demo Server',
    status: 'running',
    note: 'This is a demo version. Add your OpenAI API key to .env for full functionality.'
  });
});

app.post('/api/generate', (req, res) => {
  try {
    const { contentType, description, tone = 'professional', platform } = req.body;
    
    if (!contentType || !description) {
      return res.status(400).json({ 
        error: 'Content type and description are required' 
      });
    }

    // Generate demo content based on type and tone
    let content = '';
    
    if (contentType === 'email') {
      content = DEMO_CONTENT.email[tone] || DEMO_CONTENT.email.professional;
    } else if (contentType === 'social_media') {
      content = DEMO_CONTENT.social_media[platform] || DEMO_CONTENT.social_media.LinkedIn;
    } else if (contentType === 'blog_post') {
      content = DEMO_CONTENT.blog_post;
    } else if (contentType === 'cover_letter') {
      content = DEMO_CONTENT.cover_letter;
    } else {
      content = `Demo content for ${contentType} with ${tone} tone:\n\n${description}\n\nThis is a demo response. To get real AI-generated content, please add your OpenAI API key to the .env file.`;
    }
    
    res.json({
      success: true,
      content: content,
      generationId: Date.now().toString(),
      metadata: {
        contentType,
        tone,
        platform,
        timestamp: new Date().toISOString(),
        model: 'demo-mode'
      }
    });

  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate content. Please try again.' 
    });
  }
});

app.post('/api/refine', (req, res) => {
  try {
    const { content, refinementInstructions } = req.body;
    
    if (!content || !refinementInstructions) {
      return res.status(400).json({ 
        error: 'Content and refinement instructions are required' 
      });
    }

    // Demo refinement - just add a note
    const refinedContent = content + `\n\n[Refined based on: "${refinementInstructions}"]\n\nNote: This is a demo refinement. Add your OpenAI API key for real AI-powered refinement.`;
    
    res.json({
      success: true,
      content: refinedContent,
      metadata: {
        originalContent: content,
        refinementInstructions,
        timestamp: new Date().toISOString(),
        model: 'demo-mode'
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
    version: '1.0.0-demo'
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
  console.log(`🚀 AI Content Generator Demo Server running on port ${PORT}`);
  console.log(`📝 Visit http://localhost:${PORT} to test the API`);
  console.log(`🔑 This is demo mode - add OpenAI API key to .env for full functionality`);
});

module.exports = app;



