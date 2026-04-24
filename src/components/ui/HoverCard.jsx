import React from 'react';

export function HoverCard({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-global shadow-soft hover-card-anim p-6 border border-natural-cream/20 ${className}`}>
      {children}
    </div>
  );
}
