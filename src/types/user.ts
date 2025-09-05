import { Language, SubscriptionTier } from './index';

// User entity as specified in the data model
export interface User {
  userId: string; // UUID
  createdAt: Date; // Timestamp
  subscriptionStatus: SubscriptionTier; // Enum: 'free', 'premium'
  preferredLanguage: Language; // Enum: 'en', 'es'
  
  // Additional user properties for enhanced functionality
  email?: string;
  displayName?: string;
  avatar?: string;
  phoneNumber?: string;
  
  // Preferences
  preferences: UserPreferences;
  
  // Subscription details
  subscriptionDetails?: SubscriptionDetails;
  
  // Usage statistics
  usage: UserUsage;
  
  // Profile completion
  profileComplete: boolean;
  onboardingComplete: boolean;
  
  // Security
  lastLoginAt?: Date;
  emailVerified: boolean;
  phoneVerified: boolean;
  
  // Location preferences
  defaultLocation?: {
    state: string;
    country: string;
  };
  
  // Privacy settings
  privacySettings: PrivacySettings;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  notifications: NotificationPreferences;
  recording: RecordingPreferences;
  sharing: SharingPreferences;
  accessibility: AccessibilityPreferences;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  sms: boolean;
  legalUpdates: boolean;
  securityAlerts: boolean;
  marketingEmails: boolean;
}

export interface RecordingPreferences {
  autoSave: boolean;
  quality: 'low' | 'medium' | 'high';
  maxDuration: number; // in minutes
  includeLocation: boolean;
  autoTranscribe: boolean;
}

export interface SharingPreferences {
  defaultPlatforms: string[];
  includeLocation: boolean;
  includeTimestamp: boolean;
  autoGenerateSummary: boolean;
}

export interface AccessibilityPreferences {
  fontSize: 'small' | 'medium' | 'large';
  highContrast: boolean;
  reduceMotion: boolean;
  screenReader: boolean;
  voiceCommands: boolean;
}

export interface SubscriptionDetails {
  planId: string;
  planName: string;
  price: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly';
  startDate: Date;
  endDate?: Date;
  autoRenew: boolean;
  paymentMethod?: PaymentMethod;
  trialEndsAt?: Date;
  cancelledAt?: Date;
  features: string[];
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'crypto';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
}

export interface UserUsage {
  recordingsCount: number;
  recordingsThisMonth: number;
  storageUsed: number; // in bytes
  storageLimit: number; // in bytes
  aiSummariesGenerated: number;
  aiSummariesThisMonth: number;
  lastActiveAt: Date;
  totalSessions: number;
  averageSessionDuration: number; // in minutes
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'private';
  shareUsageData: boolean;
  allowAnalytics: boolean;
  dataRetentionPeriod: number; // in days
  autoDeleteRecordings: boolean;
  encryptRecordings: boolean;
}

// User creation and update types
export interface CreateUserRequest {
  email: string;
  password: string;
  displayName?: string;
  preferredLanguage: Language;
  acceptedTerms: boolean;
  acceptedPrivacy: boolean;
}

export interface UpdateUserRequest {
  displayName?: string;
  preferredLanguage?: Language;
  preferences?: Partial<UserPreferences>;
  defaultLocation?: {
    state: string;
    country: string;
  };
  privacySettings?: Partial<PrivacySettings>;
}

// Authentication types
export interface AuthUser {
  id: string;
  email: string;
  emailVerified: boolean;
  displayName?: string;
  avatar?: string;
  role: 'user' | 'admin' | 'moderator';
  permissions: string[];
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterRequest extends CreateUserRequest {
  confirmPassword: string;
}

export interface ResetPasswordRequest {
  email: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// User session types
export interface UserSession {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
  sessionId: string;
}

// Profile types
export interface UserProfile extends User {
  stats: {
    joinedDate: Date;
    totalRecordings: number;
    totalSummaries: number;
    streakDays: number;
    lastActivity: Date;
  };
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  category: 'usage' | 'social' | 'learning' | 'security';
}

