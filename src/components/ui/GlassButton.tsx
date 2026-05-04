import React from 'react';

interface GlassButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  fullWidth?: boolean;
}

export function GlassButton({
  children,
  onClick,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
  fullWidth = false,
}: GlassButtonProps) {
  const sizeClass = { sm: 'px-3 py-1.5 text-sm rounded-xl gap-1.5', md: 'px-5 py-3 text-sm rounded-2xl gap-2', lg: 'px-7 py-4 text-base rounded-2xl gap-2.5' }[size];
  const variantClass = { primary: 'btn-primary', ghost: 'btn-ghost', danger: 'btn-danger' }[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-glass ${sizeClass} ${variantClass} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
