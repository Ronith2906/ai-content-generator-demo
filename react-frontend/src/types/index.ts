export interface ContentGenerationRequest {
  contentType: string;
  description: string;
  tone: string;
  platform?: string;
  additionalContext?: string;
}

export interface ContentGenerationResponse {
  success: boolean;
  content: string;
  generationId: string;
  metadata: {
    contentType: string;
    tone: string;
    platform?: string;
    timestamp: string;
    model: string;
  };
}

export interface RefinementRequest {
  content: string;
  refinementInstructions: string;
  contentType: string;
}

export interface RefinementResponse {
  success: boolean;
  content: string;
  metadata: {
    originalContent: string;
    refinementInstructions: string;
    timestamp: string;
    model: string;
  };
}

export interface ApiError {
  error: string;
  retryAfter?: number;
}

export type ContentType = 'email' | 'social_media' | 'blog_post' | 'cover_letter';
export type Tone = 'professional' | 'casual' | 'friendly' | 'formal' | 'persuasive';
export type Platform = 'LinkedIn' | 'Twitter' | 'Facebook' | 'Instagram';



