// Core application types for Citizen's Shield

// User types
export interface User {
  userId: string;
  email?: string;
  createdAt: string;
  subscriptionStatus: 'free' | 'premium';
  preferredLanguage: 'en' | 'es';
  profile?: UserProfile;
}

export interface UserProfile {
  firstName?: string;
  lastName?: string;
  avatar?: string;
  phone?: string;
  emergencyContact?: EmergencyContact;
  preferences: UserPreferences;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: string;
}

export interface UserPreferences {
  notifications: boolean;
  locationServices: boolean;
  autoRecord: boolean;
  shareByDefault: boolean;
  theme: 'dark' | 'light' | 'system';
}

// Incident types
export interface Incident {
  incidentId: string;
  userId: string;
  recordedAt: string;
  latitude?: number;
  longitude?: number;
  address?: string;
  audioPath?: string;
  videoPath?: string;
  summaryText?: string;
  sharedAt?: string;
  status: 'recording' | 'processing' | 'completed' | 'error';
  metadata: IncidentMetadata;
}

export interface IncidentMetadata {
  duration?: number;
  fileSize?: number;
  deviceInfo?: string;
  weather?: string;
  jurisdiction?: string;
  tags?: string[];
  isEmergency?: boolean;
}

// Legal Guide types
export interface LegalGuide {
  guideId: string;
  title: string;
  content: string;
  state?: string;
  language: 'en' | 'es';
  category: LegalGuideCategory;
  lastUpdated: string;
  isVerified: boolean;
  version: string;
}

export type LegalGuideCategory = 
  | 'traffic-stops'
  | 'home-searches'
  | 'arrest-procedures'
  | 'miranda-rights'
  | 'general-rights'
  | 'emergency-procedures';

// Location types
export interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp: string;
}

export interface LocationInfo {
  coordinates: Location;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  jurisdiction?: string;
}

// Subscription types
export interface Subscription {
  id: string;
  userId: string;
  status: 'active' | 'inactive' | 'cancelled' | 'past_due';
  plan: 'free' | 'premium';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
}

export interface SubscriptionUsage {
  recordingsUsed: number;
  recordingsLimit: number;
  summariesUsed: number;
  summariesLimit: number;
  storageUsed: number; // in MB
  storageLimit: number; // in MB
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Recording types
export interface RecordingSession {
  id: string;
  startTime: string;
  endTime?: string;
  status: 'active' | 'paused' | 'stopped' | 'error';
  mediaType: 'audio' | 'video' | 'both';
  location?: Location;
}

export interface MediaFile {
  id: string;
  filename: string;
  url: string;
  type: 'audio' | 'video' | 'image';
  size: number;
  duration?: number;
  uploadedAt: string;
}

// AI Summary types
export interface AISummary {
  id: string;
  incidentId: string;
  content: string;
  keyPoints: string[];
  recommendations: string[];
  generatedAt: string;
  language: 'en' | 'es';
  confidence: number;
}

// Sharing types
export interface ShareOptions {
  platform: 'farcaster' | 'twitter' | 'email' | 'sms' | 'copy';
  includeLocation: boolean;
  includeMedia: boolean;
  customMessage?: string;
}

export interface SharedIncident {
  id: string;
  incidentId: string;
  platform: string;
  sharedAt: string;
  shareUrl?: string;
  isPublic: boolean;
}

// Component prop types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'recorder';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface CardProps extends BaseComponentProps {
  variant?: 'default' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface TabsProps extends BaseComponentProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

// Form types
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'tel' | 'select' | 'textarea';
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
    custom?: (value: any) => boolean | string;
  };
}

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
}

export type ErrorCode = 
  | 'NETWORK_ERROR'
  | 'AUTH_ERROR'
  | 'PERMISSION_DENIED'
  | 'QUOTA_EXCEEDED'
  | 'INVALID_INPUT'
  | 'SERVER_ERROR'
  | 'UNKNOWN_ERROR';

// Context types
export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>;
}

export interface LocationContextType {
  location: LocationInfo | null;
  loading: boolean;
  error: string | null;
  requestLocation: () => Promise<void>;
  clearLocation: () => void;
}

export interface SubscriptionContextType {
  subscription: Subscription | null;
  usage: SubscriptionUsage | null;
  loading: boolean;
  upgrade: () => Promise<void>;
  cancel: () => Promise<void>;
  checkUsage: () => Promise<void>;
}

// Hook return types
export interface UseRecordingReturn {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  startRecording: (options?: { video?: boolean }) => Promise<void>;
  pauseRecording: () => void;
  resumeRecording: () => void;
  stopRecording: () => Promise<Incident>;
  error: string | null;
}

export interface UseIncidentsReturn {
  incidents: Incident[];
  loading: boolean;
  error: string | null;
  createIncident: (data: Partial<Incident>) => Promise<Incident>;
  updateIncident: (id: string, data: Partial<Incident>) => Promise<void>;
  deleteIncident: (id: string) => Promise<void>;
  shareIncident: (id: string, options: ShareOptions) => Promise<void>;
}

export interface UseLegalGuidesReturn {
  guides: LegalGuide[];
  loading: boolean;
  error: string | null;
  getGuidesByCategory: (category: LegalGuideCategory) => LegalGuide[];
  getGuidesByState: (state: string) => LegalGuide[];
  searchGuides: (query: string) => LegalGuide[];
}

// Utility types
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// Environment types
export interface AppConfig {
  supabase: {
    url: string;
    anonKey: string;
  };
  openai: {
    apiKey: string;
  };
  features: {
    recording: boolean;
    aiSummaries: boolean;
    locationServices: boolean;
    farcasterSharing: boolean;
  };
  limits: {
    free: {
      recordings: number;
      summaries: number;
      storage: number;
    };
    premium: {
      recordings: number;
      summaries: number;
      storage: number;
    };
  };
}

// Database types (for Supabase)
export interface Database {
  public: {
    Tables: {
      users: {
        Row: User;
        Insert: Omit<User, 'userId' | 'createdAt'>;
        Update: Partial<Omit<User, 'userId'>>;
      };
      incidents: {
        Row: Incident;
        Insert: Omit<Incident, 'incidentId' | 'recordedAt'>;
        Update: Partial<Omit<Incident, 'incidentId'>>;
      };
      legal_guides: {
        Row: LegalGuide;
        Insert: Omit<LegalGuide, 'guideId' | 'lastUpdated'>;
        Update: Partial<Omit<LegalGuide, 'guideId'>>;
      };
    };
  };
}

