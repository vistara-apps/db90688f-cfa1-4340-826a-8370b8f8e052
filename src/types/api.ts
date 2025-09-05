import { User, Incident, LegalGuide, AppError } from './index';

// Generic API response wrapper
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: AppError;
  message?: string;
  timestamp: number;
  requestId: string;
}

// Paginated response
export interface PaginatedResponse<T = any> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
  totalPages: number;
}

// API endpoints configuration
export interface ApiEndpoints {
  auth: {
    login: string;
    register: string;
    logout: string;
    refresh: string;
    resetPassword: string;
    verifyEmail: string;
  };
  users: {
    profile: string;
    update: string;
    delete: string;
    preferences: string;
    subscription: string;
    usage: string;
  };
  incidents: {
    list: string;
    create: string;
    get: string;
    update: string;
    delete: string;
    startRecording: string;
    stopRecording: string;
    generateSummary: string;
    share: string;
    export: string;
  };
  legalGuides: {
    list: string;
    get: string;
    search: string;
    bookmark: string;
    rate: string;
    byState: string;
  };
  ai: {
    generateSummary: string;
    transcribe: string;
    translate: string;
    generateScript: string;
  };
  media: {
    upload: string;
    download: string;
    delete: string;
    stream: string;
  };
  location: {
    detect: string;
    legalInfo: string;
    emergency: string;
  };
  sharing: {
    farcaster: string;
    generateLink: string;
    analytics: string;
  };
  subscription: {
    plans: string;
    subscribe: string;
    cancel: string;
    update: string;
    billing: string;
  };
}

// Request/Response types for specific endpoints

// Authentication
export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RefreshTokenResponse {
  accessToken: string;
  expiresIn: number;
}

// User management
export interface UserProfileResponse {
  user: User;
  stats: {
    totalIncidents: number;
    totalRecordings: number;
    totalSummaries: number;
    storageUsed: number;
    memberSince: Date;
  };
}

export interface UpdateUserPreferencesRequest {
  preferences: Partial<User['preferences']>;
}

// Incident management
export interface CreateIncidentResponse {
  incident: Incident;
  uploadUrls?: {
    audio?: string;
    video?: string;
  };
}

export interface StartRecordingResponse {
  recordingId: string;
  uploadUrl: string;
  maxDuration: number;
  quality: string;
}

export interface StopRecordingResponse {
  recordingId: string;
  fileUrl: string;
  duration: number;
  fileSize: number;
  transcription?: string;
  summary?: string;
}

export interface GenerateSummaryRequest {
  incidentId: string;
  language?: string;
  includeTranscription?: boolean;
  customPrompt?: string;
}

export interface GenerateSummaryResponse {
  summary: string;
  keyPoints: string[];
  suggestedActions: string[];
  confidence: number;
  language: string;
  generatedAt: Date;
}

// Legal guides
export interface LegalGuidesByStateResponse {
  guides: LegalGuide[];
  stateInfo: {
    name: string;
    code: string;
    hasStopAndIdentify: boolean;
    recordingLaws: any;
    emergencyContacts: any;
  };
}

export interface BookmarkGuideRequest {
  guideId: string;
  notes?: string;
  tags?: string[];
}

export interface RateGuideRequest {
  guideId: string;
  rating: number;
  review?: string;
}

// AI services
export interface TranscribeAudioRequest {
  audioUrl: string;
  language?: string;
  includeTimestamps?: boolean;
  includeSpeakerLabels?: boolean;
}

export interface TranscribeAudioResponse {
  transcription: string;
  language: string;
  confidence: number;
  duration: number;
  segments?: Array<{
    start: number;
    end: number;
    text: string;
    confidence: number;
  }>;
  speakers?: Array<{
    speaker: string;
    segments: number[];
  }>;
}

export interface GenerateScriptRequest {
  scenario: string;
  tone: 'formal' | 'respectful' | 'assertive' | 'calm';
  language: string;
  userContext?: {
    state: string;
    situation: string;
    concerns: string[];
  };
}

export interface GenerateScriptResponse {
  script: string;
  alternatives: string[];
  tips: string[];
  warnings: string[];
  confidence: number;
}

// Media management
export interface UploadMediaRequest {
  file: File;
  incidentId: string;
  type: 'audio' | 'video' | 'image';
  metadata?: {
    duration?: number;
    quality?: string;
    codec?: string;
  };
}

export interface UploadMediaResponse {
  fileId: string;
  url: string;
  thumbnailUrl?: string;
  duration?: number;
  fileSize: number;
  mimeType: string;
}

// Location services
export interface DetectLocationResponse {
  location: {
    latitude: number;
    longitude: number;
    accuracy: number;
  };
  address: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
  };
  jurisdiction: {
    state: string;
    county?: string;
    municipality?: string;
  };
}

export interface LegalInfoByLocationResponse {
  state: string;
  applicableLaws: Array<{
    title: string;
    summary: string;
    citation: string;
    url?: string;
  }>;
  emergencyContacts: Array<{
    name: string;
    phone: string;
    type: 'police' | 'legal_aid' | 'civil_rights';
  }>;
  recordingLaws: {
    isOnePartyConsent: boolean;
    publicRecordingAllowed: boolean;
    restrictions: string[];
  };
  guides: string[]; // Guide IDs relevant to this location
}

// Sharing services
export interface ShareToFarcasterRequest {
  content: string;
  embeds?: Array<{
    url: string;
    type: 'image' | 'video' | 'link';
  }>;
  channels?: string[];
}

export interface ShareToFarcasterResponse {
  castHash: string;
  castUrl: string;
  timestamp: Date;
}

export interface GenerateShareLinkRequest {
  incidentId: string;
  includeMedia: boolean;
  expiresIn?: number; // hours
  password?: string;
}

export interface GenerateShareLinkResponse {
  shareId: string;
  shareUrl: string;
  expiresAt: Date;
  viewCount: number;
}

// Subscription management
export interface SubscriptionPlansResponse {
  plans: Array<{
    id: string;
    name: string;
    price: number;
    currency: string;
    interval: 'month' | 'year';
    features: string[];
    limits: {
      recordings: number;
      storage: number; // GB
      aiSummaries: number;
    };
    popular?: boolean;
  }>;
}

export interface SubscribeRequest {
  planId: string;
  paymentMethodId: string;
  billingAddress?: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
}

export interface SubscribeResponse {
  subscriptionId: string;
  status: 'active' | 'trialing' | 'incomplete' | 'incomplete_expired' | 'past_due' | 'canceled' | 'unpaid';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  trialEnd?: Date;
}

// Error types specific to API responses
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: any;
    validationErrors?: ValidationError[];
    requestId: string;
    timestamp: number;
  };
}

// Webhook types
export interface WebhookEvent {
  id: string;
  type: string;
  data: any;
  timestamp: Date;
  signature: string;
}

export interface IncidentWebhookEvent extends WebhookEvent {
  type: 'incident.created' | 'incident.updated' | 'incident.shared' | 'incident.deleted';
  data: {
    incident: Incident;
    user: User;
    changes?: Partial<Incident>;
  };
}

export interface UserWebhookEvent extends WebhookEvent {
  type: 'user.created' | 'user.updated' | 'user.subscribed' | 'user.unsubscribed';
  data: {
    user: User;
    changes?: Partial<User>;
  };
}

// Rate limiting
export interface RateLimitInfo {
  limit: number;
  remaining: number;
  reset: number; // Unix timestamp
  retryAfter?: number; // seconds
}

// Health check
export interface HealthCheckResponse {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: Date;
  version: string;
  services: {
    database: 'up' | 'down';
    storage: 'up' | 'down';
    ai: 'up' | 'down';
    external_apis: 'up' | 'down';
  };
  metrics: {
    uptime: number; // seconds
    responseTime: number; // ms
    errorRate: number; // percentage
  };
}

