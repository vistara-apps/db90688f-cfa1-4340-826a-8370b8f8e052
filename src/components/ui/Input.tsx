import React from 'react';
import { clsx } from 'clsx';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { BaseProps, Size, InputVariant } from '@/types/common';

export interface InputProps extends BaseProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  variant?: InputVariant;
  size?: Size;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  error?: string | boolean;
  success?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  label?: string;
  helperText?: string;
  showPasswordToggle?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      variant = 'default',
      size = 'md',
      placeholder,
      value,
      defaultValue,
      disabled = false,
      readOnly = false,
      required = false,
      error,
      success = false,
      leftIcon,
      rightIcon,
      label,
      helperText,
      showPasswordToggle = false,
      onChange,
      onFocus,
      onBlur,
      'aria-label': ariaLabel,
      'aria-describedby': ariaDescribedBy,
      id,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [internalType, setInternalType] = React.useState(type);
    const inputId = id || React.useId();
    const helperTextId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    React.useEffect(() => {
      if (type === 'password' && showPasswordToggle) {
        setInternalType(showPassword ? 'text' : 'password');
      } else {
        setInternalType(type);
      }
    }, [type, showPassword, showPasswordToggle]);

    const baseClasses = [
      'w-full',
      'font-medium',
      'transition-all',
      'duration-200',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'focus:ring-offset-bg',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'read-only:cursor-default',
    ];

    const variantClasses = {
      default: [
        'bg-surface',
        'border',
        'border-text-secondary/20',
        'text-text-primary',
        'placeholder-text-secondary',
        'focus:border-primary',
        'focus:ring-primary',
      ],
      filled: [
        'bg-surface/80',
        'border',
        'border-transparent',
        'text-text-primary',
        'placeholder-text-secondary',
        'focus:bg-surface',
        'focus:border-primary',
        'focus:ring-primary',
      ],
      outline: [
        'bg-transparent',
        'border-2',
        'border-text-secondary/30',
        'text-text-primary',
        'placeholder-text-secondary',
        'focus:border-primary',
        'focus:ring-primary',
      ],
      underline: [
        'bg-transparent',
        'border-0',
        'border-b-2',
        'border-text-secondary/30',
        'rounded-none',
        'text-text-primary',
        'placeholder-text-secondary',
        'focus:border-primary',
        'focus:ring-0',
        'focus:ring-offset-0',
        'px-0',
      ],
    };

    const sizeClasses = {
      xs: ['text-xs', 'px-2', 'py-1', 'h-6'],
      sm: ['text-sm', 'px-3', 'py-1.5', 'h-8'],
      md: ['text-sm', 'px-3', 'py-2', 'h-10'],
      lg: ['text-base', 'px-4', 'py-3', 'h-12'],
      xl: ['text-lg', 'px-6', 'py-4', 'h-14'],
    };

    const stateClasses = {
      error: [
        'border-error',
        'focus:border-error',
        'focus:ring-error',
        'text-error',
      ],
      success: [
        'border-success',
        'focus:border-success',
        'focus:ring-success',
      ],
    };

    const radiusClasses = variant === 'underline' ? [] : ['rounded-md'];

    const inputClasses = clsx(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      radiusClasses,
      error && stateClasses.error,
      success && !error && stateClasses.success,
      (leftIcon || rightIcon || (type === 'password' && showPasswordToggle)) && 'pr-10',
      leftIcon && 'pl-10',
      className
    );

    const iconSizeClasses = {
      xs: 'w-3 h-3',
      sm: 'w-4 h-4',
      md: 'w-4 h-4',
      lg: 'w-5 h-5',
      xl: 'w-6 h-6',
    };

    const iconSize = iconSizeClasses[size];

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

    const describedBy = clsx(
      ariaDescribedBy,
      helperText && helperTextId,
      error && errorId
    ).trim() || undefined;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-text-primary mb-2"
          >
            {label}
            {required && <span className="text-error ml-1">*</span>}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className={clsx('text-text-secondary', iconSize)}>
                {leftIcon}
              </span>
            </div>
          )}
          
          <input
            ref={ref}
            id={inputId}
            type={internalType}
            className={inputClasses}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            onChange={onChange}
            onFocus={onFocus}
            onBlur={onBlur}
            aria-label={ariaLabel}
            aria-describedby={describedBy}
            aria-invalid={error ? 'true' : 'false'}
            {...props}
          />
          
          {(rightIcon || (type === 'password' && showPasswordToggle) || error) && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              {error && typeof error === 'string' && (
                <AlertCircle className={clsx('text-error', iconSize)} />
              )}
              {type === 'password' && showPasswordToggle && (
                <button
                  type="button"
                  className={clsx(
                    'text-text-secondary hover:text-text-primary',
                    'focus:outline-none focus:text-text-primary',
                    'transition-colors duration-200',
                    iconSize
                  )}
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              )}
              {rightIcon && !error && !(type === 'password' && showPasswordToggle) && (
                <span className={clsx('text-text-secondary', iconSize)}>
                  {rightIcon}
                </span>
              )}
            </div>
          )}
        </div>
        
        {(helperText || error) && (
          <div className="mt-2">
            {error && typeof error === 'string' && (
              <p
                id={errorId}
                className="text-sm text-error flex items-center"
              >
                <AlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
                {error}
              </p>
            )}
            {helperText && !error && (
              <p
                id={helperTextId}
                className="text-sm text-text-secondary"
              >
                {helperText}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;

