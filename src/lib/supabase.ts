import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Database schema types (these would typically be generated from your database)
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          userId: string;
          createdAt: string;
          subscriptionStatus: 'free' | 'premium';
          preferredLanguage: 'en' | 'es';
          displayName?: string;
          avatar?: string;
          preferences: any;
          subscriptionDetails?: any;
          usage: any;
          profileComplete: boolean;
          onboardingComplete: boolean;
          lastLoginAt?: string;
          emailVerified: boolean;
          phoneVerified: boolean;
          defaultLocation?: any;
          privacySettings: any;
          role: string;
          permissions: string[];
        };
        Insert: {
          userId: string;
          createdAt?: string;
          subscriptionStatus?: 'free' | 'premium';
          preferredLanguage?: 'en' | 'es';
          displayName?: string;
          avatar?: string;
          preferences?: any;
          subscriptionDetails?: any;
          usage?: any;
          profileComplete?: boolean;
          onboardingComplete?: boolean;
          lastLoginAt?: string;
          emailVerified?: boolean;
          phoneVerified?: boolean;
          defaultLocation?: any;
          privacySettings?: any;
          role?: string;
          permissions?: string[];
        };
        Update: {
          userId?: string;
          createdAt?: string;
          subscriptionStatus?: 'free' | 'premium';
          preferredLanguage?: 'en' | 'es';
          displayName?: string;
          avatar?: string;
          preferences?: any;
          subscriptionDetails?: any;
          usage?: any;
          profileComplete?: boolean;
          onboardingComplete?: boolean;
          lastLoginAt?: string;
          emailVerified?: boolean;
          phoneVerified?: boolean;
          defaultLocation?: any;
          privacySettings?: any;
          role?: string;
          permissions?: string[];
        };
      };
      incidents: {
        Row: {
          incidentId: string;
          userId: string;
          recordedAt: string;
          latitude: number;
          longitude: number;
          audioPath?: string;
          videoPath?: string;
          summaryText?: string;
          sharedAt?: string;
          title?: string;
          description?: string;
          category: string;
          status: string;
          priority: string;
          locationDetails: any;
          mediaFiles: any[];
          aiSummary?: any;
          transcription?: any;
          shares: any[];
          collaborators: string[];
          evidenceQuality: string;
          legalRelevance: any;
          metadata: any;
          isPrivate: boolean;
          encryptionEnabled: boolean;
          createdAt: string;
          updatedAt: string;
          deletedAt?: string;
        };
        Insert: {
          incidentId: string;
          userId: string;
          recordedAt?: string;
          latitude: number;
          longitude: number;
          audioPath?: string;
          videoPath?: string;
          summaryText?: string;
          sharedAt?: string;
          title?: string;
          description?: string;
          category: string;
          status?: string;
          priority?: string;
          locationDetails?: any;
          mediaFiles?: any[];
          aiSummary?: any;
          transcription?: any;
          shares?: any[];
          collaborators?: string[];
          evidenceQuality?: string;
          legalRelevance?: any;
          metadata?: any;
          isPrivate?: boolean;
          encryptionEnabled?: boolean;
          createdAt?: string;
          updatedAt?: string;
          deletedAt?: string;
        };
        Update: {
          incidentId?: string;
          userId?: string;
          recordedAt?: string;
          latitude?: number;
          longitude?: number;
          audioPath?: string;
          videoPath?: string;
          summaryText?: string;
          sharedAt?: string;
          title?: string;
          description?: string;
          category?: string;
          status?: string;
          priority?: string;
          locationDetails?: any;
          mediaFiles?: any[];
          aiSummary?: any;
          transcription?: any;
          shares?: any[];
          collaborators?: string[];
          evidenceQuality?: string;
          legalRelevance?: any;
          metadata?: any;
          isPrivate?: boolean;
          encryptionEnabled?: boolean;
          createdAt?: string;
          updatedAt?: string;
          deletedAt?: string;
        };
      };
      legal_guides: {
        Row: {
          guideId: string;
          state: string;
          content: string;
          language: 'en' | 'es';
          title: string;
          description: string;
          category: string;
          subcategory?: string;
          sections: any[];
          quickTips: any[];
          scripts: any[];
          version: string;
          lastUpdated: string;
          createdAt: string;
          updatedBy: string;
          jurisdiction: any;
          applicableLaws: any[];
          precedents: any[];
          verificationStatus: string;
          verifiedBy?: string;
          verifiedAt?: string;
          accuracy: number;
          viewCount: number;
          bookmarkCount: number;
          shareCount: number;
          rating: number;
          reviewCount: number;
          readingLevel: string;
          estimatedReadTime: number;
          tags: string[];
          keywords: string[];
          isPublic: boolean;
          requiresSubscription: boolean;
          availableOffline: boolean;
          relatedGuides: string[];
          prerequisites: string[];
          followUpGuides: string[];
        };
        Insert: {
          guideId: string;
          state: string;
          content: string;
          language: 'en' | 'es';
          title: string;
          description: string;
          category: string;
          subcategory?: string;
          sections?: any[];
          quickTips?: any[];
          scripts?: any[];
          version?: string;
          lastUpdated?: string;
          createdAt?: string;
          updatedBy: string;
          jurisdiction?: any;
          applicableLaws?: any[];
          precedents?: any[];
          verificationStatus?: string;
          verifiedBy?: string;
          verifiedAt?: string;
          accuracy?: number;
          viewCount?: number;
          bookmarkCount?: number;
          shareCount?: number;
          rating?: number;
          reviewCount?: number;
          readingLevel?: string;
          estimatedReadTime?: number;
          tags?: string[];
          keywords?: string[];
          isPublic?: boolean;
          requiresSubscription?: boolean;
          availableOffline?: boolean;
          relatedGuides?: string[];
          prerequisites?: string[];
          followUpGuides?: string[];
        };
        Update: {
          guideId?: string;
          state?: string;
          content?: string;
          language?: 'en' | 'es';
          title?: string;
          description?: string;
          category?: string;
          subcategory?: string;
          sections?: any[];
          quickTips?: any[];
          scripts?: any[];
          version?: string;
          lastUpdated?: string;
          createdAt?: string;
          updatedBy?: string;
          jurisdiction?: any;
          applicableLaws?: any[];
          precedents?: any[];
          verificationStatus?: string;
          verifiedBy?: string;
          verifiedAt?: string;
          accuracy?: number;
          viewCount?: number;
          bookmarkCount?: number;
          shareCount?: number;
          rating?: number;
          reviewCount?: number;
          readingLevel?: string;
          estimatedReadTime?: number;
          tags?: string[];
          keywords?: string[];
          isPublic?: boolean;
          requiresSubscription?: boolean;
          availableOffline?: boolean;
          relatedGuides?: string[];
          prerequisites?: string[];
          followUpGuides?: string[];
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

// Helper functions for common database operations
export const dbHelpers = {
  // User operations
  async createUser(userData: Database['public']['Tables']['users']['Insert']) {
    const { data, error } = await supabase
      .from('users')
      .insert([userData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserById(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('userId', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateUser(userId: string, updates: Database['public']['Tables']['users']['Update']) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('userId', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Incident operations
  async createIncident(incidentData: Database['public']['Tables']['incidents']['Insert']) {
    const { data, error } = await supabase
      .from('incidents')
      .insert([incidentData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getIncidentsByUser(userId: string, limit = 10, offset = 0) {
    const { data, error } = await supabase
      .from('incidents')
      .select('*')
      .eq('userId', userId)
      .order('createdAt', { ascending: false })
      .range(offset, offset + limit - 1);
    
    if (error) throw error;
    return data;
  },

  async updateIncident(incidentId: string, updates: Database['public']['Tables']['incidents']['Update']) {
    const { data, error } = await supabase
      .from('incidents')
      .update(updates)
      .eq('incidentId', incidentId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Legal guide operations
  async getLegalGuides(filters: {
    state?: string;
    language?: 'en' | 'es';
    category?: string;
    limit?: number;
    offset?: number;
  } = {}) {
    let query = supabase
      .from('legal_guides')
      .select('*')
      .eq('isPublic', true);

    if (filters.state) {
      query = query.eq('state', filters.state);
    }
    if (filters.language) {
      query = query.eq('language', filters.language);
    }
    if (filters.category) {
      query = query.eq('category', filters.category);
    }

    query = query
      .order('rating', { ascending: false })
      .range(filters.offset || 0, (filters.offset || 0) + (filters.limit || 10) - 1);

    const { data, error } = await query;
    
    if (error) throw error;
    return data;
  },

  async getLegalGuideById(guideId: string) {
    const { data, error } = await supabase
      .from('legal_guides')
      .select('*')
      .eq('guideId', guideId)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Storage operations
  async uploadFile(bucket: string, path: string, file: File) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file);
    
    if (error) throw error;
    return data;
  },

  async getFileUrl(bucket: string, path: string) {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);
    
    return data.publicUrl;
  },

  async deleteFile(bucket: string, path: string) {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);
    
    if (error) throw error;
  },
};

