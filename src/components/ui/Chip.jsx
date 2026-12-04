import React from 'react';

export function Chip({
  children,
  active = false,
  onClick,
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-1.5 rounded-full min-h-[40px] px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';
  const style = active
    ? 'bg-primary text-on-primary shadow-sm'
    : 'bg-surface text-ink border border-border hover:bg-surface-low';

  if (onClick) {
    return (
      <button
        type={type}
        onClick={onClick}
        aria-pressed={active}
        className={`${base} ${style} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <span className={`${base} ${style} ${className}`} {...props}>
      {children}
    </span>
  );
}
