import React from 'react';

export const Card = ({
  children,
  className = '',
  hoverEffect = false,
  padding = 'md', // sm, md, lg, none
  border = true,
  onClick,
  ...props
}) => {
  return (
    <div
      className={`card ${hoverEffect ? 'card-hover' : ''} card-p-${padding} ${
        border ? 'card-bordered' : ''
      } ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '', title, subtitle, action }) => {
  return (
    <div className={`card-header ${className}`}>
      <div>
        {title && <h3 className="card-title">{title}</h3>}
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
      </div>
      {action && <div className="card-header-action">{action}</div>}
      {children}
    </div>
  );
};

export const CardBody = ({ children, className = '' }) => {
  return <div className={`card-body ${className}`}>{children}</div>;
};

export const CardFooter = ({ children, className = '' }) => {
  return <div className={`card-footer ${className}`}>{children}</div>;
};

export default Card;

