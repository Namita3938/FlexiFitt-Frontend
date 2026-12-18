import React from 'react';

export const Badge = ({
  children,
  variant = 'neutral', // primary, success, warning, danger, neutral
  size = 'md',        // sm, md
  className = '',
  icon: Icon,
}) => {
  return (
    <span className={`badge badge-${variant} badge-${size} ${className}`}>
      {Icon && <Icon size={size === 'sm' ? 12 : 14} className="badge-icon" />}
      <span>{children}</span>
    </span>
  );
};

export default Badge;

