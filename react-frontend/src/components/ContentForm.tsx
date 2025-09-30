import React, { useState } from 'react';
import { ContentType, Tone, Platform } from '../types';

interface ContentFormProps {
  onSubmit: (data: {
    contentType: ContentType;
    description: string;
    tone: Tone;
    platform?: Platform;
    additionalContext?: string;
  }) => void;
  isLoading: boolean;
}

const ContentForm: React.FC<ContentFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    contentType: '' as ContentType | '',
    description: '',
    tone: 'professional' as Tone,
    platform: 'LinkedIn' as Platform,
    additionalContext: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const contentTypes: { value: ContentType; label: string }[] = [
    { value: 'email', label: 'Email' },
    { value: 'social_media', label: 'Social Media Post' },
    { value: 'blog_post', label: 'Blog Post' },
    { value: 'cover_letter', label: 'Cover Letter' },
  ];

  const tones: { value: Tone; label: string }[] = [
    { value: 'professional', label: 'Professional' },
    { value: 'casual', label: 'Casual' },
    { value: 'friendly', label: 'Friendly' },
    { value: 'formal', label: 'Formal' },
    { value: 'persuasive', label: 'Persuasive' },
  ];

  const platforms: { value: Platform; label: string }[] = [
    { value: 'LinkedIn', label: 'LinkedIn' },
    { value: 'Twitter', label: 'Twitter' },
    { value: 'Facebook', label: 'Facebook' },
    { value: 'Instagram', label: 'Instagram' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleToneSelect = (tone: Tone) => {
    setFormData(prev => ({ ...prev, tone }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.contentType) {
      newErrors.contentType = 'Please select a content type';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Please provide a description';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }

    if (formData.additionalContext && formData.additionalContext.length > 500) {
      newErrors.additionalContext = 'Additional context must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const { contentType, description, tone, platform, additionalContext } = formData;
    
    onSubmit({
      contentType: contentType as ContentType,
      description: description.trim(),
      tone,
      platform: contentType === 'social_media' ? platform : undefined,
      additionalContext: additionalContext.trim() || undefined,
    });
  };

  const showPlatformField = formData.contentType === 'social_media';

  return (
    <div className="content-form">
      <h2 className="form-title">
        <i className="fas fa-edit"></i>
        Content Requirements
      </h2>
      
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="contentType" className="form-label">
            Content Type *
          </label>
          <select
            id="contentType"
            value={formData.contentType}
            onChange={(e) => handleInputChange('contentType', e.target.value)}
            className={`form-select ${errors.contentType ? 'error' : ''}`}
            disabled={isLoading}
          >
            <option value="">Select content type...</option>
            {contentTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {errors.contentType && (
            <span className="error-message">{errors.contentType}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description *
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Describe what you need (e.g., 'I need an email inviting someone to a meeting')"
            className={`form-textarea ${errors.description ? 'error' : ''}`}
            disabled={isLoading}
            rows={4}
          />
          {errors.description && (
            <span className="error-message">{errors.description}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Tone</label>
          <div className="tone-options">
            {tones.map(tone => (
              <button
                key={tone.value}
                type="button"
                className={`tone-option ${formData.tone === tone.value ? 'selected' : ''}`}
                onClick={() => handleToneSelect(tone.value)}
                disabled={isLoading}
              >
                {tone.label}
              </button>
            ))}
          </div>
        </div>

        {showPlatformField && (
          <div className="form-group">
            <label htmlFor="platform" className="form-label">
              Social Media Platform
            </label>
            <select
              id="platform"
              value={formData.platform}
              onChange={(e) => handleInputChange('platform', e.target.value)}
              className="form-select"
              disabled={isLoading}
            >
              {platforms.map(platform => (
                <option key={platform.value} value={platform.value}>
                  {platform.label}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="additionalContext" className="form-label">
            Additional Context (Optional)
          </label>
          <textarea
            id="additionalContext"
            value={formData.additionalContext}
            onChange={(e) => handleInputChange('additionalContext', e.target.value)}
            placeholder="Any specific requirements, target audience, or additional details..."
            className={`form-textarea ${errors.additionalContext ? 'error' : ''}`}
            disabled={isLoading}
            rows={3}
          />
          {errors.additionalContext && (
            <span className="error-message">{errors.additionalContext}</span>
          )}
          <div className="character-count">
            {formData.additionalContext.length}/500
          </div>
        </div>

        <button
          type="submit"
          className="generate-btn"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Generating...
            </>
          ) : (
            <>
              <i className="fas fa-magic"></i>
              Generate Content
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ContentForm;
