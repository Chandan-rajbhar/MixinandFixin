import React from 'react';

const VARIANTS = {
  primary: 'bg-primary text-on-primary shadow-soft hover:opacity-95',
  accent: 'bg-accent text-onAccent shadow-soft hover:opacity-95',
  secondary: 'bg-surface-low text-ink border border-border hover:bg-surface-tint',
  ghost: 'bg-transparent text-ink hover:bg-surface-low',
  outline: 'bg-surface text-ink border border-border hover:bg-surface-low',
};

const SIZES = {
  sm: 'min-h-[40px] px-4 py-2 text-xs',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-sm',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
