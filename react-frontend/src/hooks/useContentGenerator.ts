import { useState, useCallback } from 'react';
import { contentApi } from '../services/api';
import { 
  ContentGenerationRequest, 
  ContentGenerationResponse, 
  RefinementRequest
} from '../types';

interface UseContentGeneratorReturn {
  // State
  isLoading: boolean;
  isRefining: boolean;
  generatedContent: string | null;
  metadata: ContentGenerationResponse['metadata'] | null;
  error: string | null;
  
  // Actions
  generateContent: (request: ContentGenerationRequest) => Promise<void>;
  refineContent: (request: RefinementRequest) => Promise<void>;
  clearContent: () => void;
  clearError: () => void;
}

export const useContentGenerator = (): UseContentGeneratorReturn => {
  const [isLoading, setIsLoading] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<ContentGenerationResponse['metadata'] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateContent = useCallback(async (request: ContentGenerationRequest) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await contentApi.generateContent(request);
      
      if (response.success) {
        setGeneratedContent(response.content);
        setMetadata(response.metadata);
      } else {
        setError('Failed to generate content. Please try again.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refineContent = useCallback(async (request: RefinementRequest) => {
    setIsRefining(true);
    setError(null);
    
    try {
      const response = await contentApi.refineContent(request);
      
      if (response.success) {
        setGeneratedContent(response.content);
        setMetadata(prev => prev ? {
          ...prev,
          timestamp: response.metadata.timestamp
        } : null);
      } else {
        setError('Failed to refine content. Please try again.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsRefining(false);
    }
  }, []);

  const clearContent = useCallback(() => {
    setGeneratedContent(null);
    setMetadata(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isLoading,
    isRefining,
    generatedContent,
    metadata,
    error,
    generateContent,
    refineContent,
    clearContent,
    clearError,
  };
};
