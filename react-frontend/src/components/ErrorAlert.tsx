import React from 'react';

interface ErrorAlertProps {
  error: string | null;
  onDismiss: () => void;
}

const ErrorAlert: React.FC<ErrorAlertProps> = ({ error, onDismiss }) => {
  if (!error) return null;

  return (
    <div className="error-alert">
      <div className="error-content">
        <i className="fas fa-exclamation-triangle"></i>
        <span className="error-message">{error}</span>
      </div>
      <button
        className="error-dismiss"
        onClick={onDismiss}
        aria-label="Dismiss error"
      >
        <i className="fas fa-times"></i>
      </button>
    </div>
  );
};

export default ErrorAlert;



