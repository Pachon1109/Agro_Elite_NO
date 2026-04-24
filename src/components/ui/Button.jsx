import React from 'react';

export function Button({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) {
  const baseClasses = variant === 'primary' 
    ? 'btn-primary px-6 py-3' 
    : 'btn-secondary px-6 py-3';
    
  return (
    <button className={`${baseClasses} ${className}`} {...props}>
      {children}
    </button>
  );
}
