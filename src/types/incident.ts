import { Language, Location, MediaFile } from './index';

// Incident entity as specified in the data model
export interface Incident {
  incidentId: string; // UUID
  userId: string; // UUID, FK
  recordedAt: Date; // Timestamp
  latitude: number;
  longitude: number;
  audioPath?: string;
  videoPath?: string;
  summaryText?: string;
  sharedAt?: Date; // Timestamp, nullable
  
  // Additional incident properties for enhanced functionality
  title?: string;
  description?: string;
  category: IncidentCategory;
  status: IncidentStatus;
  priority: IncidentPriority;
  
  // Location details
  locationDetails: LocationDetails;
  
  // Media files
  mediaFiles: MediaFile[];
  
  // AI-generated content
  aiSummary?: AISummary;
  transcription?: Transcription;
  
  // Sharing and collaboration
  shares: IncidentShare[];
  collaborators: string[]; // User IDs
  
  // Legal and evidence
  evidenceQuality: EvidenceQuality;
  legalRelevance: LegalRelevance;
  
  // Metadata
  metadata: IncidentMetadata;
  
  // Privacy and security
  isPrivate: boolean;
  encryptionEnabled: boolean;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export type IncidentCategory = 
  | 'traffic_stop'
  | 'search'
  | 'arrest'
  | 'questioning'
  | 'protest'
  | 'public_interaction'
  | 'home_visit'
  | 'workplace'
  | 'other';

export type IncidentStatus = 
  | 'recording'
  | 'processing'
  | 'completed'
  | 'shared'
  | 'archived'
  | 'deleted';

export type IncidentPriority = 
  | 'low'
  | 'medium'
  | 'high'
  | 'urgent';

export interface LocationDetails {
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  landmark?: string;
  accuracy: number;
  source: 'gps' | 'network' | 'manual';
  timestamp: Date;
}

export interface AISummary {
  id: string;
  content: string;
  language: Language;
  confidence: number; // 0-1
  keyPoints: string[];
  suggestedActions: string[];
  legalConsiderations: string[];
  generatedAt: Date;
  model: string; // AI model used
  version: string;
}

export interface Transcription {
  id: string;
  text: string;
  language: Language;
  confidence: number; // 0-1
  timestamps: TranscriptionSegment[];
  speakerLabels?: SpeakerLabel[];
  generatedAt: Date;
  service: 'openai' | 'google' | 'aws' | 'azure';
}

export interface TranscriptionSegment {
  start: number; // seconds
  end: number; // seconds
  text: string;
  confidence: number;
  speaker?: string;
}

export interface SpeakerLabel {
  speaker: string;
  segments: number[]; // segment indices
  confidence: number;
}

export interface IncidentShare {
  id: string;
  platform: 'farcaster' | 'twitter' | 'email' | 'sms' | 'link';
  sharedAt: Date;
  sharedBy: string; // User ID
  recipientId?: string;
  shareUrl?: string;
  messageId?: string; // Platform-specific message ID
  viewCount: number;
  isPublic: boolean;
}

export type EvidenceQuality = 
  | 'excellent'
  | 'good'
  | 'fair'
  | 'poor'
  | 'unusable';

export interface LegalRelevance {
  score: number; // 0-10
  factors: string[];
  suggestedActions: string[];
  relatedLaws: string[];
  jurisdiction: string;
  assessedAt: Date;
  assessedBy: 'ai' | 'legal_expert' | 'user';
}

export interface IncidentMetadata {
  deviceInfo: DeviceInfo;
  appVersion: string;
  recordingSettings: RecordingSettings;
  environmentalFactors: EnvironmentalFactors;
  userAgent: string;
  ipAddress?: string; // Hashed for privacy
  sessionId: string;
}

export interface DeviceInfo {
  platform: string;
  os: string;
  osVersion: string;
  browser: string;
  browserVersion: string;
  screenResolution: string;
  timezone: string;
  language: string;
}

export interface RecordingSettings {
  audioQuality: 'low' | 'medium' | 'high';
  videoQuality?: 'low' | 'medium' | 'high';
  frameRate?: number;
  bitrate?: number;
  codec: string;
  duration: number; // seconds
  fileSize: number; // bytes
}

export interface EnvironmentalFactors {
  noiseLevel?: number; // dB
  lightLevel?: number; // lux
  weather?: string;
  temperature?: number; // Celsius
  humidity?: number; // percentage
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
}

// Incident creation and update types
export interface CreateIncidentRequest {
  title?: string;
  description?: string;
  category: IncidentCategory;
  priority?: IncidentPriority;
  location: Location;
  isPrivate?: boolean;
  encryptionEnabled?: boolean;
}

export interface UpdateIncidentRequest {
  title?: string;
  description?: string;
  category?: IncidentCategory;
  priority?: IncidentPriority;
  summaryText?: string;
  isPrivate?: boolean;
  status?: IncidentStatus;
}

export interface StartRecordingRequest {
  incidentId: string;
  recordingType: 'audio' | 'video' | 'both';
  quality: 'low' | 'medium' | 'high';
  maxDuration?: number; // seconds
}

export interface StopRecordingRequest {
  incidentId: string;
  recordingId: string;
  generateSummary?: boolean;
  generateTranscription?: boolean;
}

// Incident search and filtering
export interface IncidentSearchParams {
  query?: string;
  category?: IncidentCategory[];
  status?: IncidentStatus[];
  priority?: IncidentPriority[];
  dateFrom?: Date;
  dateTo?: Date;
  location?: {
    state?: string;
    city?: string;
    radius?: number; // km
  };
  hasMedia?: boolean;
  hasSummary?: boolean;
  isShared?: boolean;
  sortBy?: 'date' | 'priority' | 'relevance';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface IncidentSearchResult {
  incidents: Incident[];
  total: number;
  hasMore: boolean;
  facets: {
    categories: { [key in IncidentCategory]: number };
    statuses: { [key in IncidentStatus]: number };
    priorities: { [key in IncidentPriority]: number };
    locations: { state: string; count: number }[];
  };
}

// Incident analytics
export interface IncidentAnalytics {
  totalIncidents: number;
  incidentsByCategory: { [key in IncidentCategory]: number };
  incidentsByStatus: { [key in IncidentStatus]: number };
  incidentsByMonth: { month: string; count: number }[];
  averageRecordingDuration: number;
  totalStorageUsed: number;
  mostActiveLocations: { location: string; count: number }[];
  sharingStats: {
    totalShares: number;
    sharesByPlatform: { [platform: string]: number };
    averageViewsPerShare: number;
  };
}

// Incident export types
export interface IncidentExportRequest {
  incidentIds: string[];
  format: 'json' | 'csv' | 'pdf';
  includeMedia: boolean;
  includeTranscriptions: boolean;
  includeSummaries: boolean;
  password?: string; // For encrypted exports
}

export interface IncidentExportResult {
  exportId: string;
  downloadUrl: string;
  expiresAt: Date;
  fileSize: number;
  format: string;
  createdAt: Date;
}

