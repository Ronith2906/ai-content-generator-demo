#!/usr/bin/env node

/**
 * Demo script for AI Content Generator
 * This script demonstrates the API endpoints and functionality
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:3008';

// Demo data
const demos = [
  {
    name: 'Professional Email',
    data: {
      contentType: 'email',
      description: 'I need an email inviting someone to a meeting about project planning',
      tone: 'professional',
      additionalContext: 'The meeting is scheduled for next Tuesday at 2 PM'
    }
  },
  {
    name: 'LinkedIn Post',
    data: {
      contentType: 'social_media',
      description: 'I want to share my thoughts on the future of AI in software development',
      tone: 'professional',
      platform: 'LinkedIn',
      additionalContext: 'Target audience: software developers and tech professionals'
    }
  },
  {
    name: 'Blog Post',
    data: {
      contentType: 'blog_post',
      description: 'Write about the benefits of remote work for software development teams',
      tone: 'friendly',
      additionalContext: 'Include practical tips and real-world examples'
    }
  },
  {
    name: 'Cover Letter',
    data: {
      contentType: 'cover_letter',
      description: 'I need a cover letter for a Senior Software Engineer position at a tech startup',
      tone: 'professional',
      additionalContext: 'I have 5 years of experience in full-stack development and React'
    }
  }
];

async function testHealthCheck() {
  console.log('🏥 Testing health check...');
  try {
    const response = await axios.get(`${BASE_URL}/api/health`);
    console.log('✅ Health check passed:', response.data);
    return true;
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
    return false;
  }
}

async function testContentGeneration(demo) {
  console.log(`\n📝 Testing ${demo.name}...`);
  try {
    const response = await axios.post(`${BASE_URL}/api/generate`, demo.data);
    
    if (response.data.success) {
      console.log('✅ Content generated successfully!');
      console.log('📄 Generated content:');
      console.log('─'.repeat(50));
      console.log(response.data.content);
      console.log('─'.repeat(50));
      console.log('📊 Metadata:', response.data.metadata);
      return response.data;
    } else {
      console.log('❌ Content generation failed:', response.data.error);
      return null;
    }
  } catch (error) {
    console.log('❌ API error:', error.response?.data?.error || error.message);
    return null;
  }
}

async function testContentRefinement(originalContent, contentType) {
  console.log('\n🔧 Testing content refinement...');
  try {
    const response = await axios.post(`${BASE_URL}/api/refine`, {
      content: originalContent,
      refinementInstructions: 'Make it shorter and more casual',
      contentType: contentType
    });
    
    if (response.data.success) {
      console.log('✅ Content refined successfully!');
      console.log('📄 Refined content:');
      console.log('─'.repeat(50));
      console.log(response.data.content);
      console.log('─'.repeat(50));
      return true;
    } else {
      console.log('❌ Content refinement failed:', response.data.error);
      return false;
    }
  } catch (error) {
    console.log('❌ Refinement error:', error.response?.data?.error || error.message);
    return false;
  }
}

async function runDemo() {
  console.log('🚀 AI Content Generator Demo');
  console.log('═'.repeat(50));
  
  // Test health check
  const isHealthy = await testHealthCheck();
  if (!isHealthy) {
    console.log('\n❌ Server is not running. Please start the server first:');
    console.log('   npm start');
    process.exit(1);
  }
  
  // Test content generation
  for (const demo of demos) {
    const result = await testContentGeneration(demo);
    
    // Test refinement if generation was successful
    if (result && result.content) {
      await testContentRefinement(result.content, result.metadata.contentType);
    }
    
    // Wait a bit between requests to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log('\n🎉 Demo completed!');
  console.log('\n💡 Tips:');
  console.log('   - Visit http://localhost:3008 to use the web interface');
  console.log('   - Check the README.md for detailed documentation');
  console.log('   - Review PROMPT_ENGINEERING_GUIDE.md for technical details');
}

// Run the demo
if (require.main === module) {
  runDemo().catch(console.error);
}

module.exports = { runDemo, testHealthCheck, testContentGeneration, testContentRefinement };



