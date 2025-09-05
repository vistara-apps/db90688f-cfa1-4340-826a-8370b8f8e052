import React from 'react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import { BaseProps, Size } from '@/types/common';
import Button from './ui/Button';

export interface ActionButtonProps extends BaseProps {
  variant?: 'primary' | 'secondary' | 'recorder';
  size?: Size;
  icon?: React.ReactNode;
  label: string;
  description?: string;
  loading?: boolean;
  disabled?: boolean;
  urgent?: boolean;
  pulse?: boolean;
  onClick?: () => void;
  'aria-label'?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  className,
  variant = 'primary',
  size = 'lg',
  icon,
  label,
  description,
  loading = false,
  disabled = false,
  urgent = false,
  pulse = false,
  onClick,
  'aria-label': ariaLabel,
  ...props
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          button: clsx(
            'bg-primary hover:bg-primary/90 text-white',
            'shadow-lg hover:shadow-xl',
            urgent && 'bg-error hover:bg-error/90',
            pulse && 'animate-pulse-slow'
          ),
          icon: 'text-white',
          label: 'text-white',
          description: 'text-white/80',
        };
      case 'secondary':
        return {
          button: clsx(
            'bg-surface hover:bg-surface/80 text-text-primary',
            'border border-text-secondary/20 hover:border-text-secondary/40',
            'shadow-sm hover:shadow-md'
          ),
          icon: 'text-text-primary',
          label: 'text-text-primary',
          description: 'text-text-secondary',
        };
      case 'recorder':
        return {
          button: clsx(
            'bg-error hover:bg-error/90 text-white',
            'shadow-lg hover:shadow-xl',
            'border-4 border-error/20',
            loading && 'animate-recording',
            pulse && 'animate-pulse-slow'
          ),
          icon: 'text-white',
          label: 'text-white',
          description: 'text-white/80',
        };
      default:
        return {
          button: '',
          icon: '',
          label: '',
          description: '',
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return {
          button: 'p-4 min-h-[4rem]',
          icon: 'w-5 h-5',
          label: 'text-sm font-medium',
          description: 'text-xs mt-1',
        };
      case 'md':
        return {
          button: 'p-6 min-h-[5rem]',
          icon: 'w-6 h-6',
          label: 'text-base font-semibold',
          description: 'text-sm mt-1',
        };
      case 'lg':
        return {
          button: 'p-8 min-h-[6rem]',
          icon: 'w-8 h-8',
          label: 'text-lg font-semibold',
          description: 'text-sm mt-2',
        };
      case 'xl':
        return {
          button: 'p-10 min-h-[8rem]',
          icon: 'w-10 h-10',
          label: 'text-xl font-bold',
          description: 'text-base mt-2',
        };
      default:
        return {
          button: 'p-6 min-h-[5rem]',
          icon: 'w-6 h-6',
          label: 'text-base font-semibold',
          description: 'text-sm mt-1',
        };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();

  return (
    <motion.div
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ duration: 0.2 }}
      className={className}
      {...props}
    >
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || loading}
        aria-label={ariaLabel || label}
        className={clsx(
          'w-full rounded-lg transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'flex flex-col items-center justify-center text-center',
          variantStyles.button,
          sizeStyles.button,
          variant === 'primary' && 'focus:ring-primary',
          variant === 'secondary' && 'focus:ring-surface',
          variant === 'recorder' && 'focus:ring-error'
        )}
      >
        {/* Icon */}
        {icon && (
          <div className={clsx(
            'flex items-center justify-center mb-2',
            loading && 'animate-spin',
            variantStyles.icon,
            sizeStyles.icon
          )}>
            {icon}
          </div>
        )}

        {/* Label */}
        <div className={clsx(variantStyles.label, sizeStyles.label)}>
          {loading ? 'Loading...' : label}
        </div>

        {/* Description */}
        {description && !loading && (
          <div className={clsx(variantStyles.description, sizeStyles.description)}>
            {description}
          </div>
        )}

        {/* Loading indicator for recorder variant */}
        {loading && variant === 'recorder' && (
          <div className="mt-2 flex items-center space-x-1">
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
            <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
        )}

        {/* Urgent indicator */}
        {urgent && !loading && (
          <div className="absolute top-2 right-2">
            <div className="w-3 h-3 bg-white rounded-full animate-ping" />
            <div className="absolute inset-0 w-3 h-3 bg-white rounded-full" />
          </div>
        )}
      </button>
    </motion.div>
  );
};

// Specialized recorder button component
export interface RecorderButtonProps extends Omit<ActionButtonProps, 'variant'> {
  isRecording?: boolean;
  recordingDuration?: number;
  onStartRecording?: () => void;
  onStopRecording?: () => void;
}

export const RecorderButton: React.FC<RecorderButtonProps> = ({
  isRecording = false,
  recordingDuration = 0,
  onStartRecording,
  onStopRecording,
  ...props
}) => {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleClick = () => {
    if (isRecording) {
      onStopRecording?.();
    } else {
      onStartRecording?.();
    }
  };

  return (
    <ActionButton
      {...props}
      variant="recorder"
      loading={isRecording}
      pulse={!isRecording}
      urgent={isRecording}
      label={isRecording ? 'Stop Recording' : 'Start Recording'}
      description={
        isRecording 
          ? `Recording: ${formatDuration(recordingDuration)}`
          : 'Tap to begin incident recording'
      }
      onClick={handleClick}
      aria-label={
        isRecording 
          ? `Stop recording. Current duration: ${formatDuration(recordingDuration)}`
          : 'Start incident recording'
      }
    />
  );
};

// Emergency action button with special styling
export interface EmergencyButtonProps extends Omit<ActionButtonProps, 'variant' | 'urgent'> {
  emergencyType?: 'record' | 'call' | 'share';
}

export const EmergencyButton: React.FC<EmergencyButtonProps> = ({
  emergencyType = 'record',
  ...props
}) => {
  const getEmergencyConfig = () => {
    switch (emergencyType) {
      case 'record':
        return {
          label: 'Emergency Record',
          description: 'Start recording immediately',
          className: 'bg-error hover:bg-error/90',
        };
      case 'call':
        return {
          label: 'Call for Help',
          description: 'Contact emergency services',
          className: 'bg-warning hover:bg-warning/90',
        };
      case 'share':
        return {
          label: 'Share Location',
          description: 'Send location to contacts',
          className: 'bg-info hover:bg-info/90',
        };
      default:
        return {
          label: 'Emergency Action',
          description: 'Take immediate action',
          className: 'bg-error hover:bg-error/90',
        };
    }
  };

  const config = getEmergencyConfig();

  return (
    <ActionButton
      {...props}
      variant="primary"
      urgent={true}
      pulse={true}
      label={config.label}
      description={config.description}
      className={clsx(config.className, props.className)}
    />
  );
};

export default ActionButton;

