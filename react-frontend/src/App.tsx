import React from 'react';
import { useContentGenerator } from './hooks/useContentGenerator';
import ContentForm from './components/ContentForm';
import ContentOutput from './components/ContentOutput';
import ErrorAlert from './components/ErrorAlert';
import { ContentType, Tone, Platform } from './types';
import './App.css';

const App: React.FC = () => {
  const {
    isLoading,
    isRefining,
    generatedContent,
    metadata,
    error,
    generateContent,
    refineContent,
    clearError,
  } = useContentGenerator();

  const handleGenerateContent = async (data: {
    contentType: ContentType;
    description: string;
    tone: Tone;
    platform?: Platform;
    additionalContext?: string;
  }) => {
    await generateContent(data);
  };

  const handleRefineContent = async (instructions: string) => {
    if (!generatedContent || !metadata) return;
    
    await refineContent({
      content: generatedContent,
      refinementInstructions: instructions,
      contentType: metadata.contentType,
    });
  };

  const handleRegenerate = async () => {
    if (!metadata) return;
    
    // Re-generate with the same parameters
    await generateContent({
      contentType: metadata.contentType as ContentType,
      description: 'Regenerating content...', // This would need to be stored
      tone: metadata.tone as Tone,
      platform: metadata.platform as Platform,
    });
  };

  const handleCopyContent = async () => {
    if (!generatedContent) return;
    
    try {
      await navigator.clipboard.writeText(generatedContent);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy content:', err);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>
            <i className="fas fa-robot"></i>
            AI Content Generator
          </h1>
          <p>Demonstrating Prompt Engineering & Generative AI Skills</p>
        </header>

        <ErrorAlert error={error} onDismiss={clearError} />

        <div className="main-content">
          <ContentForm
            onSubmit={handleGenerateContent}
            isLoading={isLoading}
          />
          
          <ContentOutput
            content={generatedContent}
            metadata={metadata}
            isLoading={isLoading}
            isRefining={isRefining}
            onRefine={handleRefineContent}
            onRegenerate={handleRegenerate}
            onCopy={handleCopyContent}
          />
        </div>

        <footer className="footer">
          <p>
            Built with React, TypeScript, and OpenAI GPT-4
          </p>
          <p>
            <a 
              href="https://github.com/your-username/ai-content-generator" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <i className="fab fa-github"></i>
              View on GitHub
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;