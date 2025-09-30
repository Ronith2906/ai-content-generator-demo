import axios from 'axios';
import { 
  ContentGenerationRequest, 
  ContentGenerationResponse, 
  RefinementRequest, 
  RefinementResponse
} from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3009';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error);
    
    if (error.response?.status === 429) {
      const retryAfter = error.response.data?.retryAfter;
      const errorMessage = `Rate limit exceeded. Please try again in ${retryAfter || 60} seconds.`;
      return Promise.reject(new Error(errorMessage));
    }
    
    if (error.response?.status === 402) {
      return Promise.reject(new Error('API quota exceeded. Please check your OpenAI account.'));
    }
    
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Request timeout. Please try again.'));
    }
    
    if (!error.response) {
      return Promise.reject(new Error('Network error. Please check your connection.'));
    }
    
    const errorMessage = error.response.data?.error || 'An unexpected error occurred.';
    return Promise.reject(new Error(errorMessage));
  }
);

export const contentApi = {
  generateContent: async (request: ContentGenerationRequest): Promise<ContentGenerationResponse> => {
    const response = await api.post('/api/generate', request);
    return response.data as ContentGenerationResponse;
  },

  refineContent: async (request: RefinementRequest): Promise<RefinementResponse> => {
    const response = await api.post('/api/refine', request);
    return response.data as RefinementResponse;
  },

  healthCheck: async (): Promise<{ status: string; timestamp: string; version: string }> => {
    const response = await api.get('/api/health');
    return response.data as { status: string; timestamp: string; version: string };
  },
};

export default api;
