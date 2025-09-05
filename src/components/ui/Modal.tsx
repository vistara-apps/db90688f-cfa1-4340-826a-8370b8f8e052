import React from 'react';
import { createPortal } from 'react-dom';
import { clsx } from 'clsx';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ModalProps } from '@/types/common';
import Button from './Button';

const Modal: React.FC<ModalProps> = ({
  children,
  className,
  open,
  onClose,
  title,
  size = 'md',
  closable = true,
  maskClosable = true,
  keyboard = true,
  centered = true,
  destroyOnClose = false,
  ...props
}) => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (keyboard && event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [open, keyboard, onClose]);

  const sizeClasses = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  const handleMaskClick = (event: React.MouseEvent) => {
    if (maskClosable && event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!mounted) return null;

  const modalContent = (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-modal flex items-center justify-center p-4"
          style={{ zIndex: 'var(--z-modal)' }}
          {...props}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            style={{ zIndex: 'var(--z-modal-backdrop)' }}
            onClick={handleMaskClick}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={clsx(
              'relative w-full bg-surface rounded-lg shadow-card-hover',
              'max-h-[90vh] overflow-hidden',
              sizeClasses[size],
              centered ? 'mx-auto' : '',
              className
            )}
            style={{ zIndex: 'var(--z-modal)' }}
          >
            {/* Header */}
            {(title || closable) && (
              <div className="flex items-center justify-between p-6 border-b border-text-secondary/10">
                {title && (
                  <h2 className="text-heading font-semibold text-text-primary">
                    {title}
                  </h2>
                )}
                {closable && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="ml-auto -mr-2"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            )}

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-8rem)]">
              {(!destroyOnClose || open) && children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
};

// Modal sub-components
export interface ModalHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  children,
  className,
}) => {
  return (
    <div
      className={clsx(
        'flex items-center justify-between p-6 border-b border-text-secondary/10',
        className
      )}
    >
      {children}
    </div>
  );
};

export interface ModalContentProps {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
}

export const ModalContent: React.FC<ModalContentProps> = ({
  children,
  className,
  padding = true,
}) => {
  return (
    <div
      className={clsx(
        'overflow-y-auto max-h-[calc(90vh-8rem)]',
        padding && 'p-6',
        className
      )}
    >
      {children}
    </div>
  );
};

export interface ModalFooterProps {
  children: React.ReactNode;
  className?: string;
  justify?: 'start' | 'center' | 'end' | 'between';
}

export const ModalFooter: React.FC<ModalFooterProps> = ({
  children,
  className,
  justify = 'end',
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
        'flex items-center gap-3 p-6 border-t border-text-secondary/10',
        justifyClasses[justify],
        className
      )}
    >
      {children}
    </div>
  );
};

export default Modal;

