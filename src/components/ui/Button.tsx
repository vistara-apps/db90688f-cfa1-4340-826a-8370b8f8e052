import React from 'react';
import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';
import { BaseProps, Size, ButtonVariant } from '@/types/common';

export interface ButtonProps extends BaseProps {
  variant?: ButtonVariant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      onClick,
      type = 'button',
      'aria-label': ariaLabel,
      ...props
    },
    ref
  ) => {
    const baseClasses = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-medium',
      'rounded-md',
      'transition-all',
      'duration-200',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'focus:ring-offset-bg',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:pointer-events-none',
    ];

    const variantClasses = {
      primary: [
        'bg-primary',
        'text-white',
        'hover:bg-primary/90',
        'focus:ring-primary',
        'shadow-sm',
        'hover:shadow-md',
      ],
      secondary: [
        'bg-surface',
        'text-text-primary',
        'hover:bg-surface/80',
        'focus:ring-surface',
        'border',
        'border-text-secondary/20',
        'hover:border-text-secondary/40',
      ],
      outline: [
        'bg-transparent',
        'text-primary',
        'border',
        'border-primary',
        'hover:bg-primary',
        'hover:text-white',
        'focus:ring-primary',
      ],
      ghost: [
        'bg-transparent',
        'text-text-primary',
        'hover:bg-surface/50',
        'focus:ring-text-secondary',
      ],
      link: [
        'bg-transparent',
        'text-primary',
        'hover:text-primary/80',
        'underline-offset-4',
        'hover:underline',
        'focus:ring-primary',
        'p-0',
        'h-auto',
      ],
      destructive: [
        'bg-error',
        'text-white',
        'hover:bg-error/90',
        'focus:ring-error',
        'shadow-sm',
        'hover:shadow-md',
      ],
    };

    const sizeClasses = {
      xs: ['text-xs', 'px-2', 'py-1', 'h-6'],
      sm: ['text-sm', 'px-3', 'py-1.5', 'h-8'],
      md: ['text-sm', 'px-4', 'py-2', 'h-10'],
      lg: ['text-base', 'px-6', 'py-3', 'h-12'],
      xl: ['text-lg', 'px-8', 'py-4', 'h-14'],
    };

    const iconSizeClasses = {
      xs: 'w-3 h-3',
      sm: 'w-4 h-4',
      md: 'w-4 h-4',
      lg: 'w-5 h-5',
      xl: 'w-6 h-6',
    };

    const classes = clsx(
      baseClasses,
      variantClasses[variant],
      variant !== 'link' && sizeClasses[size],
      fullWidth && 'w-full',
      className
    );

    const iconSize = iconSizeClasses[size];

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={disabled || loading}
        onClick={onClick}
        aria-label={ariaLabel}
        {...props}
      >
        {loading && (
          <Loader2 className={clsx('animate-spin', iconSize, children && 'mr-2')} />
        )}
        {!loading && leftIcon && (
          <span className={clsx(iconSize, children && 'mr-2')}>{leftIcon}</span>
        )}
        {children}
        {!loading && rightIcon && (
          <span className={clsx(iconSize, children && 'ml-2')}>{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;

