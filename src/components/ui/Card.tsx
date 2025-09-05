import React from 'react';
import { clsx } from 'clsx';
import { BaseProps, CardVariant } from '@/types/common';

export interface CardProps extends BaseProps {
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
  clickable?: boolean;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      className,
      variant = 'default',
      padding = 'md',
      hoverable = false,
      clickable = false,
      onClick,
      ...props
    },
    ref
  ) => {
    const baseClasses = [
      'bg-surface',
      'rounded-lg',
      'transition-all',
      'duration-200',
    ];

    const variantClasses = {
      default: ['shadow-card'],
      elevated: ['shadow-card-hover'],
      outlined: ['border', 'border-text-secondary/20', 'shadow-none'],
      filled: ['bg-surface/80', 'shadow-none'],
    };

    const paddingClasses = {
      none: [],
      sm: ['p-4'],
      md: ['p-6'],
      lg: ['p-8'],
    };

    const interactiveClasses = {
      hoverable: ['hover:shadow-card-hover'],
      clickable: [
        'cursor-pointer',
        'hover:shadow-card-hover',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-primary',
        'focus:ring-offset-2',
        'focus:ring-offset-bg',
      ],
    };

    const classes = clsx(
      baseClasses,
      variantClasses[variant],
      paddingClasses[padding],
      hoverable && interactiveClasses.hoverable,
      clickable && interactiveClasses.clickable,
      className
    );

    const Component = clickable ? 'button' : 'div';

    return (
      <Component
        ref={ref as any}
        className={classes}
        onClick={onClick}
        role={clickable ? 'button' : undefined}
        tabIndex={clickable ? 0 : undefined}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Card.displayName = 'Card';

// Card sub-components
export interface CardHeaderProps extends BaseProps {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className,
  title,
  subtitle,
  action,
  ...props
}) => {
  return (
    <div
      className={clsx(
        'flex items-start justify-between',
        'pb-4',
        'border-b border-text-secondary/10',
        className
      )}
      {...props}
    >
      <div className="flex-1 min-w-0">
        {title && (
          <h3 className="text-heading text-text-primary font-semibold truncate">
            {title}
          </h3>
        )}
        {subtitle && (
          <p className="text-caption text-text-secondary mt-1 truncate">
            {subtitle}
          </p>
        )}
        {children}
      </div>
      {action && <div className="flex-shrink-0 ml-4">{action}</div>}
    </div>
  );
};

export interface CardContentProps extends BaseProps {
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const CardContent: React.FC<CardContentProps> = ({
  children,
  className,
  padding = 'none',
  ...props
}) => {
  const paddingClasses = {
    none: [],
    sm: ['py-2'],
    md: ['py-4'],
    lg: ['py-6'],
  };

  return (
    <div
      className={clsx('text-body text-text-primary', paddingClasses[padding], className)}
      {...props}
    >
      {children}
    </div>
  );
};

export interface CardFooterProps extends BaseProps {
  justify?: 'start' | 'center' | 'end' | 'between';
}

export const CardFooter: React.FC<CardFooterProps> = ({
  children,
  className,
  justify = 'end',
  ...props
}) => {
  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
  };

  return (
    <div
      className={clsx(
        'flex items-center',
        'pt-4',
        'border-t border-text-secondary/10',
        justifyClasses[justify],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

