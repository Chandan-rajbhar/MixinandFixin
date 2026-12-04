import React from 'react';

export function Card({ children, className = '', padding = 'p-4', ...props }) {
  return (
    <div
      className={`bg-surface text-ink rounded-card border border-border/70 shadow-soft ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
