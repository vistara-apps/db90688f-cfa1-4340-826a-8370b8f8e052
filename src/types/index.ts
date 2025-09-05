// Re-export all types for easy importing
export * from './user';
export * from './incident';
export * from './legal-guide';
export * from './api';
export * from './common';

// Global app types
export interface AppConfig {
  name: string;
  version: string;
  description: string;
  supportedLanguages: Language[];
  features: {
    recording: boolean;
    aiSummary: boolean;
    socialSharing: boolean;
    offlineMode: boolean;
  };
}

export type Language = 'en' | 'es';

export type SubscriptionTier = 'free' | 'premium';

export type Theme = 'light' | 'dark' | 'system';

export interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: number;
}

export interface GeolocationState {
  state: string;
  country: string;
  city?: string;
  region?: string;
}

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: number;
}

export type ErrorCode = 
  | 'AUTH_ERROR'
  | 'NETWORK_ERROR'
  | 'PERMISSION_DENIED'
  | 'STORAGE_ERROR'
  | 'RECORDING_ERROR'
  | 'AI_ERROR'
  | 'VALIDATION_ERROR'
  | 'SUBSCRIPTION_ERROR'
  | 'UNKNOWN_ERROR';

// Component prop types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface LoadingState {
  isLoading: boolean;
  error?: AppError | null;
}

// Form types
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'select' | 'textarea' | 'checkbox';
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
}

// Navigation types
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  badge?: string | number;
  disabled?: boolean;
}

// Media types
export interface MediaFile {
  id: string;
  type: 'audio' | 'video' | 'image';
  url: string;
  filename: string;
  size: number;
  duration?: number; // for audio/video
  mimeType: string;
  createdAt: Date;
}

// Sharing types
export interface ShareOptions {
  title: string;
  text: string;
  url?: string;
  files?: File[];
}

export interface SocialPlatform {
  id: string;
  name: string;
  icon: string;
  enabled: boolean;
  requiresAuth: boolean;
}

