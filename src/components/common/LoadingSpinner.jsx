import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingSpinner = ({
  size = 'md',
  message = 'Loading...',
  fullPage = false,
}) => {
  const pixelSize = size === 'sm' ? 20 : size === 'lg' ? 40 : 28;

  const content = (
    <div className={`spinner-wrapper ${fullPage ? 'full-page' : ''}`}>
      <Loader2 size={pixelSize} className="spinner-icon animate-spin text-primary" />
      {message && <p className="spinner-text">{message}</p>}
    </div>
  );

  return content;
};

export default LoadingSpinner;

