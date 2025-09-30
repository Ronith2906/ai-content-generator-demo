import React, { useState } from 'react';

interface ContentOutputProps {
  content: string | null;
  metadata: {
    contentType: string;
    tone: string;
    platform?: string;
    timestamp: string;
    model: string;
  } | null;
  isLoading: boolean;
  isRefining: boolean;
  onRefine: (instructions: string) => void;
  onRegenerate: () => void;
  onCopy: () => void;
}

const ContentOutput: React.FC<ContentOutputProps> = ({
  content,
  metadata,
  isLoading,
  isRefining,
  onRefine,
  onRegenerate,
  onCopy,
}) => {
  const [showRefinement, setShowRefinement] = useState(false);
  const [refinementInstructions, setRefinementInstructions] = useState('');

  const handleRefine = () => {
    if (refinementInstructions.trim()) {
      onRefine(refinementInstructions.trim());
      setRefinementInstructions('');
      setShowRefinement(false);
    }
  };

  const handleCancelRefinement = () => {
    setRefinementInstructions('');
    setShowRefinement(false);
  };

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const formatContentType = (contentType: string) => {
    return contentType
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  if (isLoading) {
    return (
      <div className="content-output">
        <h2 className="output-title">
          <i className="fas fa-file-alt"></i>
          Generated Content
        </h2>
        <div className="loading">
          <div className="spinner"></div>
          <p>Generating your content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="content-output">
      <h2 className="output-title">
        <i className="fas fa-file-alt"></i>
        Generated Content
      </h2>
      
      {content ? (
        <>
          <div className="output-content">
            <pre>{content}</pre>
          </div>

          <div className="output-actions">
            <button
              className="btn btn-primary"
              onClick={() => setShowRefinement(true)}
              disabled={isRefining}
            >
              <i className="fas fa-edit"></i>
              Refine
            </button>
            <button
              className="btn btn-secondary"
              onClick={onRegenerate}
              disabled={isRefining}
            >
              <i className="fas fa-redo"></i>
              Regenerate
            </button>
            <button
              className="btn btn-success"
              onClick={onCopy}
            >
              <i className="fas fa-copy"></i>
              Copy
            </button>
          </div>

          {metadata && (
            <div className="metadata">
              <div className="metadata-item">
                <span className="metadata-label">Type:</span>
                {formatContentType(metadata.contentType)}
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Tone:</span>
                {metadata.tone.charAt(0).toUpperCase() + metadata.tone.slice(1)}
              </div>
              {metadata.platform && (
                <div className="metadata-item">
                  <span className="metadata-label">Platform:</span>
                  {metadata.platform}
                </div>
              )}
              <div className="metadata-item">
                <span className="metadata-label">Generated:</span>
                {formatTimestamp(metadata.timestamp)}
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Model:</span>
                {metadata.model}
              </div>
            </div>
          )}

          {showRefinement && (
            <div className="refinement-section">
              <h3 className="refinement-title">
                <i className="fas fa-tools"></i>
                Refine Content
              </h3>
              
              <div className="form-group">
                <label htmlFor="refinementInstructions" className="form-label">
                  Refinement Instructions
                </label>
                <textarea
                  id="refinementInstructions"
                  value={refinementInstructions}
                  onChange={(e) => setRefinementInstructions(e.target.value)}
                  placeholder="Describe how you'd like to refine the content (e.g., 'Make it shorter', 'Add more technical details', 'Change the tone to be more casual')"
                  className="form-textarea"
                  rows={3}
                />
              </div>
              
              <div className="refinement-actions">
                <button
                  className="btn btn-primary"
                  onClick={handleRefine}
                  disabled={!refinementInstructions.trim() || isRefining}
                >
                  {isRefining ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Refining...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-check"></i>
                      Apply Refinement
                    </>
                  )}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={handleCancelRefinement}
                  disabled={isRefining}
                >
                  <i className="fas fa-times"></i>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="output-placeholder">
          <i className="fas fa-file-alt"></i>
          <p>Your generated content will appear here...</p>
        </div>
      )}
    </div>
  );
};

export default ContentOutput;



