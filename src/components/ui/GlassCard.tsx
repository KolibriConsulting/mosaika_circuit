import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'dark' | 'accent' | 'purple';
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function GlassCard({ children, className = '', variant = 'default', onClick, style }: GlassCardProps) {
  const variantClass = {
    default: 'glass',
    dark: 'glass-dark',
    accent: 'glass-accent',
    purple: 'glass-purple',
  }[variant];

  return (
    <div
      className={`rounded-2xl ${variantClass} ${onClick ? 'cursor-pointer hover:scale-[1.01] transition-transform' : ''} ${className}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  );
}
