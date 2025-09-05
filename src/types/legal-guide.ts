import { Language } from './index';

// LegalGuide entity as specified in the data model
export interface LegalGuide {
  guideId: string; // UUID
  state: string;
  content: string; // Text
  language: Language; // Enum: 'en', 'es'
  
  // Additional legal guide properties for enhanced functionality
  title: string;
  description: string;
  category: LegalGuideCategory;
  subcategory?: string;
  
  // Content structure
  sections: LegalGuideSection[];
  quickTips: QuickTip[];
  scripts: LegalScript[];
  
  // Metadata
  version: string;
  lastUpdated: Date;
  createdAt: Date;
  updatedBy: string; // User ID or system
  
  // Legal information
  jurisdiction: Jurisdiction;
  applicableLaws: ApplicableLaw[];
  precedents: LegalPrecedent[];
  
  // Content quality and verification
  verificationStatus: VerificationStatus;
  verifiedBy?: string; // Legal expert ID
  verifiedAt?: Date;
  accuracy: number; // 0-10 rating
  
  // Usage and engagement
  viewCount: number;
  bookmarkCount: number;
  shareCount: number;
  rating: number; // 0-5 stars
  reviewCount: number;
  
  // Accessibility and formatting
  readingLevel: ReadingLevel;
  estimatedReadTime: number; // minutes
  tags: string[];
  keywords: string[];
  
  // Availability and access
  isPublic: boolean;
  requiresSubscription: boolean;
  availableOffline: boolean;
  
  // Related content
  relatedGuides: string[]; // Guide IDs
  prerequisites: string[]; // Guide IDs
  followUpGuides: string[]; // Guide IDs
}

export type LegalGuideCategory = 
  | 'traffic_stops'
  | 'searches'
  | 'arrests'
  | 'questioning'
  | 'protests'
  | 'home_visits'
  | 'workplace_rights'
  | 'constitutional_rights'
  | 'miranda_rights'
  | 'consent'
  | 'recording_rights'
  | 'general_interactions';

export interface LegalGuideSection {
  id: string;
  title: string;
  content: string;
  order: number;
  type: SectionType;
  importance: 'critical' | 'important' | 'helpful';
  
  // Interactive elements
  hasQuiz: boolean;
  hasVideo: boolean;
  hasAudio: boolean;
  hasInteractiveElements: boolean;
  
  // Content formatting
  formatting: ContentFormatting;
  
  // Legal references
  citations: Citation[];
  statutes: Statute[];
}

export type SectionType = 
  | 'overview'
  | 'your_rights'
  | 'what_to_say'
  | 'what_not_to_say'
  | 'step_by_step'
  | 'examples'
  | 'exceptions'
  | 'consequences'
  | 'resources';

export interface ContentFormatting {
  hasHighlights: boolean;
  hasBulletPoints: boolean;
  hasNumberedSteps: boolean;
  hasCallouts: boolean;
  hasWarnings: boolean;
  textSize: 'small' | 'medium' | 'large';
  useSimpleLanguage: boolean;
}

export interface QuickTip {
  id: string;
  title: string;
  content: string;
  type: 'do' | 'dont' | 'remember' | 'warning' | 'tip';
  priority: number; // 1-10
  applicableScenarios: string[];
  icon?: string;
}

export interface LegalScript {
  id: string;
  title: string;
  scenario: string;
  script: string;
  language: Language;
  tone: 'formal' | 'respectful' | 'assertive' | 'calm';
  
  // Usage context
  whenToUse: string[];
  whenNotToUse: string[];
  alternatives: string[];
  
  // Effectiveness
  successRate?: number; // percentage
  userRating: number; // 0-5 stars
  timesUsed: number;
  
  // Variations
  variations: ScriptVariation[];
}

export interface ScriptVariation {
  id: string;
  title: string;
  script: string;
  context: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface Jurisdiction {
  state: string;
  stateCode: string;
  country: string;
  countryCode: string;
  
  // Legal system details
  legalSystem: 'common_law' | 'civil_law' | 'mixed';
  courtSystem: CourtSystem;
  
  // Specific characteristics
  hasStopAndIdentify: boolean;
  recordingLaws: RecordingLaws;
  consentLaws: ConsentLaws;
  
  // Contact information
  emergencyNumber: string;
  nonEmergencyNumber?: string;
  civilRightsOffice?: ContactInfo;
  legalAidSociety?: ContactInfo;
}

export interface CourtSystem {
  levels: CourtLevel[];
  appealProcess: string;
  jurisdictionLimits: string;
}

export interface CourtLevel {
  name: string;
  jurisdiction: string;
  appealTo?: string;
}

export interface RecordingLaws {
  isOnePartyConsent: boolean;
  publicRecordingAllowed: boolean;
  policeRecordingAllowed: boolean;
  restrictions: string[];
  penalties: string[];
}

export interface ConsentLaws {
  searchConsent: ConsentRequirement;
  questioningConsent: ConsentRequirement;
  homeEntry: ConsentRequirement;
}

export interface ConsentRequirement {
  required: boolean;
  exceptions: string[];
  howToWithdraw: string;
  consequences: string[];
}

export interface ContactInfo {
  name: string;
  phone: string;
  email?: string;
  website?: string;
  address?: string;
  hours?: string;
}

export interface ApplicableLaw {
  id: string;
  title: string;
  citation: string;
  summary: string;
  fullText?: string;
  url?: string;
  
  // Classification
  type: 'constitutional' | 'federal' | 'state' | 'local' | 'case_law';
  level: 'supreme_court' | 'federal' | 'state' | 'local';
  
  // Dates
  enactedDate: Date;
  lastAmended?: Date;
  effectiveDate: Date;
  
  // Relevance
  relevanceScore: number; // 0-10
  applicableScenarios: string[];
}

export interface LegalPrecedent {
  id: string;
  caseName: string;
  citation: string;
  court: string;
  decisionDate: Date;
  summary: string;
  
  // Key details
  keyHoldings: string[];
  relevantFacts: string[];
  legalPrinciples: string[];
  
  // Impact
  precedentialValue: 'binding' | 'persuasive' | 'informational';
  overruled: boolean;
  overruledBy?: string;
  
  // References
  fullTextUrl?: string;
  relatedCases: string[];
}

export type VerificationStatus = 
  | 'unverified'
  | 'pending_review'
  | 'verified'
  | 'needs_update'
  | 'disputed';

export type ReadingLevel = 
  | 'elementary'
  | 'middle_school'
  | 'high_school'
  | 'college'
  | 'graduate';

export interface Citation {
  id: string;
  type: 'law' | 'case' | 'regulation' | 'article' | 'book';
  title: string;
  citation: string;
  url?: string;
  accessDate?: Date;
}

export interface Statute {
  id: string;
  title: string;
  code: string;
  section: string;
  subsection?: string;
  text: string;
  url?: string;
}

// Legal guide search and filtering
export interface LegalGuideSearchParams {
  query?: string;
  state?: string;
  category?: LegalGuideCategory[];
  language?: Language;
  requiresSubscription?: boolean;
  verificationStatus?: VerificationStatus[];
  readingLevel?: ReadingLevel[];
  tags?: string[];
  sortBy?: 'relevance' | 'date' | 'rating' | 'views';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface LegalGuideSearchResult {
  guides: LegalGuide[];
  total: number;
  hasMore: boolean;
  facets: {
    categories: { [key in LegalGuideCategory]: number };
    states: { [state: string]: number };
    languages: { [key in Language]: number };
    readingLevels: { [key in ReadingLevel]: number };
    tags: { tag: string; count: number }[];
  };
}

// Legal guide creation and updates
export interface CreateLegalGuideRequest {
  title: string;
  description: string;
  state: string;
  language: Language;
  category: LegalGuideCategory;
  subcategory?: string;
  content: string;
  sections: Omit<LegalGuideSection, 'id'>[];
  quickTips: Omit<QuickTip, 'id'>[];
  scripts: Omit<LegalScript, 'id'>[];
  tags: string[];
  isPublic: boolean;
  requiresSubscription: boolean;
}

export interface UpdateLegalGuideRequest {
  title?: string;
  description?: string;
  content?: string;
  sections?: LegalGuideSection[];
  quickTips?: QuickTip[];
  scripts?: LegalScript[];
  tags?: string[];
  isPublic?: boolean;
  requiresSubscription?: boolean;
  verificationStatus?: VerificationStatus;
}

// Legal guide analytics
export interface LegalGuideAnalytics {
  totalGuides: number;
  guidesByCategory: { [key in LegalGuideCategory]: number };
  guidesByState: { [state: string]: number };
  guidesByLanguage: { [key in Language]: number };
  averageRating: number;
  totalViews: number;
  totalBookmarks: number;
  totalShares: number;
  mostPopularGuides: {
    guideId: string;
    title: string;
    views: number;
    rating: number;
  }[];
  recentlyUpdated: {
    guideId: string;
    title: string;
    lastUpdated: Date;
  }[];
}

// User interactions with legal guides
export interface UserGuideInteraction {
  userId: string;
  guideId: string;
  interactionType: 'view' | 'bookmark' | 'share' | 'rate' | 'comment';
  timestamp: Date;
  metadata?: {
    rating?: number;
    comment?: string;
    shareplatform?: string;
    timeSpent?: number; // seconds
    sectionsViewed?: string[];
  };
}

export interface GuideBookmark {
  id: string;
  userId: string;
  guideId: string;
  createdAt: Date;
  notes?: string;
  tags?: string[];
}

export interface GuideRating {
  id: string;
  userId: string;
  guideId: string;
  rating: number; // 1-5
  review?: string;
  createdAt: Date;
  updatedAt: Date;
  helpful: number; // count of helpful votes
  notHelpful: number; // count of not helpful votes
}

