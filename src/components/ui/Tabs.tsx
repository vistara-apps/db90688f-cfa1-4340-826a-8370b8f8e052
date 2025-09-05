import React from 'react';
import { clsx } from 'clsx';
import { BaseProps } from '@/types/common';

export interface TabItem {
  key: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
  badge?: string | number;
  icon?: React.ReactNode;
}

export interface TabsProps extends BaseProps {
  items: TabItem[];
  activeKey?: string;
  defaultActiveKey?: string;
  onChange?: (key: string) => void;
  variant?: 'default' | 'pills' | 'underline';
  size?: 'sm' | 'md' | 'lg';
  centered?: boolean;
  fullWidth?: boolean;
}

const Tabs: React.FC<TabsProps> = ({
  children,
  className,
  items,
  activeKey,
  defaultActiveKey,
  onChange,
  variant = 'default',
  size = 'md',
  centered = false,
  fullWidth = false,
  ...props
}) => {
  const [internalActiveKey, setInternalActiveKey] = React.useState(
    activeKey || defaultActiveKey || items[0]?.key
  );

  const currentActiveKey = activeKey || internalActiveKey;

  const handleTabClick = (key: string, disabled?: boolean) => {
    if (disabled) return;
    
    if (!activeKey) {
      setInternalActiveKey(key);
    }
    onChange?.(key);
  };

  const activeItem = items.find(item => item.key === currentActiveKey);

  const tabListClasses = clsx(
    'flex',
    centered && 'justify-center',
    fullWidth && 'w-full',
    variant === 'default' && 'border-b border-text-secondary/20',
    variant === 'pills' && 'bg-surface/50 rounded-lg p-1',
    variant === 'underline' && 'border-b border-text-secondary/20',
    className
  );

  const tabClasses = (item: TabItem, isActive: boolean) => {
    const baseClasses = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-medium',
      'transition-all',
      'duration-200',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-primary',
      'focus:ring-offset-2',
      'focus:ring-offset-bg',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
    ];

    const sizeClasses = {
      sm: ['text-sm', 'px-3', 'py-2'],
      md: ['text-sm', 'px-4', 'py-2.5'],
      lg: ['text-base', 'px-6', 'py-3'],
    };

    const variantClasses = {
      default: [
        'border-b-2',
        'border-transparent',
        '-mb-px',
        isActive
          ? ['text-primary', 'border-primary']
          : ['text-text-secondary', 'hover:text-text-primary', 'hover:border-text-secondary/40'],
      ],
      pills: [
        'rounded-md',
        isActive
          ? ['bg-primary', 'text-white', 'shadow-sm']
          : ['text-text-secondary', 'hover:text-text-primary', 'hover:bg-surface/80'],
      ],
      underline: [
        'border-b-2',
        'border-transparent',
        'pb-2',
        isActive
          ? ['text-primary', 'border-primary']
          : ['text-text-secondary', 'hover:text-text-primary'],
      ],
    };

    return clsx(
      baseClasses,
      sizeClasses[size],
      variantClasses[variant],
      fullWidth && 'flex-1',
      item.disabled && 'cursor-not-allowed opacity-50'
    );
  };

  return (
    <div className="w-full" {...props}>
      {/* Tab List */}
      <div
        role="tablist"
        className={tabListClasses}
        aria-orientation="horizontal"
      >
        {items.map((item) => {
          const isActive = item.key === currentActiveKey;
          
          return (
            <button
              key={item.key}
              role="tab"
              type="button"
              className={tabClasses(item, isActive)}
              onClick={() => handleTabClick(item.key, item.disabled)}
              disabled={item.disabled}
              aria-selected={isActive}
              aria-controls={`tabpanel-${item.key}`}
              id={`tab-${item.key}`}
              tabIndex={isActive ? 0 : -1}
            >
              {item.icon && (
                <span className="mr-2 flex-shrink-0">
                  {item.icon}
                </span>
              )}
              <span className="truncate">{item.label}</span>
              {item.badge && (
                <span
                  className={clsx(
                    'ml-2 px-2 py-0.5 text-xs rounded-full',
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-text-secondary/20 text-text-secondary'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="mt-4">
        {items.map((item) => {
          const isActive = item.key === currentActiveKey;
          
          return (
            <div
              key={item.key}
              role="tabpanel"
              id={`tabpanel-${item.key}`}
              aria-labelledby={`tab-${item.key}`}
              hidden={!isActive}
              className={clsx(
                'focus:outline-none',
                isActive ? 'block' : 'hidden'
              )}
              tabIndex={0}
            >
              {item.content}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Alternative compound component API
export interface TabListProps extends BaseProps {
  variant?: 'default' | 'pills' | 'underline';
  centered?: boolean;
  fullWidth?: boolean;
}

export const TabList: React.FC<TabListProps> = ({
  children,
  className,
  variant = 'default',
  centered = false,
  fullWidth = false,
  ...props
}) => {
  const classes = clsx(
    'flex',
    centered && 'justify-center',
    fullWidth && 'w-full',
    variant === 'default' && 'border-b border-text-secondary/20',
    variant === 'pills' && 'bg-surface/50 rounded-lg p-1',
    variant === 'underline' && 'border-b border-text-secondary/20',
    className
  );

  return (
    <div role="tablist" className={classes} {...props}>
      {children}
    </div>
  );
};

export interface TabProps extends BaseProps {
  value: string;
  disabled?: boolean;
  active?: boolean;
  onClick?: (value: string) => void;
}

export const Tab: React.FC<TabProps> = ({
  children,
  className,
  value,
  disabled = false,
  active = false,
  onClick,
  ...props
}) => {
  const handleClick = () => {
    if (!disabled) {
      onClick?.(value);
    }
  };

  const classes = clsx(
    'inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium',
    'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary',
    'focus:ring-offset-2 focus:ring-offset-bg',
    active
      ? 'text-primary border-b-2 border-primary -mb-px'
      : 'text-text-secondary hover:text-text-primary border-b-2 border-transparent -mb-px',
    disabled && 'opacity-50 cursor-not-allowed',
    className
  );

  return (
    <button
      role="tab"
      type="button"
      className={classes}
      onClick={handleClick}
      disabled={disabled}
      aria-selected={active}
      {...props}
    >
      {children}
    </button>
  );
};

export interface TabPanelProps extends BaseProps {
  value: string;
  active?: boolean;
}

export const TabPanel: React.FC<TabPanelProps> = ({
  children,
  className,
  value,
  active = false,
  ...props
}) => {
  return (
    <div
      role="tabpanel"
      className={clsx(
        'focus:outline-none mt-4',
        active ? 'block' : 'hidden',
        className
      )}
      hidden={!active}
      tabIndex={0}
      {...props}
    >
      {children}
    </div>
  );
};

export default Tabs;

