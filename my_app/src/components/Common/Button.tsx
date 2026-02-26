import { cn } from '../../lib/utils';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
  fullWidth?: boolean;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-4 py-2 text-sm',
        variant === 'primary' && 'bg-blue-600 hover:bg-blue-700 text-white',
        variant === 'ghost' &&
          'bg-transparent hover:bg-black/5 text-gray-700 hover:text-gray-900',
        variant === 'danger' && 'bg-red-600/20 hover:bg-red-600/40 text-red-400',
        fullWidth && 'w-full',
        className
      )}
    >
      {children}
    </button>
  );
}
