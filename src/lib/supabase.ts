import { createClient } from '@supabase/supabase-js';
import { createClientComponentClient, createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import type { Database } from '@/types';

// Environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

// Client-side Supabase client
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
  global: {
    headers: {
      'X-Client-Info': 'citizens-shield-web',
    },
  },
});

// Client component helper
export const createSupabaseClient = () => {
  return createClientComponentClient<Database>();
};

// Server component helper
export const createSupabaseServerClient = () => {
  return createServerComponentClient<Database>({ cookies });
};

// Service role client (server-side only)
export const supabaseAdmin = createClient<Database>(
  supabaseUrl,
  supabaseServiceKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

// Database table helpers
export const tables = {
  users: 'users',
  incidents: 'incidents',
  legal_guides: 'legal_guides',
  subscriptions: 'subscriptions',
  media_files: 'media_files',
  ai_summaries: 'ai_summaries',
  shared_incidents: 'shared_incidents',
} as const;

// Storage bucket names
export const buckets = {
  incidents: 'incidents',
  avatars: 'avatars',
  legal_documents: 'legal-documents',
} as const;

// Row Level Security (RLS) policies helper
export const rls = {
  // Enable RLS on tables
  enableRLS: async (tableName: string) => {
    const { error } = await supabaseAdmin.rpc('enable_rls', {
      table_name: tableName,
    });
    if (error) throw error;
  },

  // Create policy for user data access
  createUserPolicy: async (tableName: string, policyName: string) => {
    const { error } = await supabaseAdmin.rpc('create_user_policy', {
      table_name: tableName,
      policy_name: policyName,
    });
    if (error) throw error;
  },
};

// Auth helpers
export const auth = {
  // Get current user
  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  },

  // Sign in with email and password
  signInWithPassword: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  // Sign up with email and password
  signUp: async (email: string, password: string, metadata?: any) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata,
      },
    });
    if (error) throw error;
    return data;
  },

  // Sign out
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  // Reset password
  resetPassword: async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });
    if (error) throw error;
  },

  // Update password
  updatePassword: async (password: string) => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
  },

  // Update user metadata
  updateUser: async (attributes: any) => {
    const { error } = await supabase.auth.updateUser(attributes);
    if (error) throw error;
  },
};

// Database helpers
export const db = {
  // Generic CRUD operations
  async create<T>(table: string, data: Omit<T, 'id' | 'created_at' | 'updated_at'>) {
    const { data: result, error } = await supabase
      .from(table)
      .insert(data)
      .select()
      .single();
    
    if (error) throw error;
    return result as T;
  },

  async read<T>(table: string, id: string) {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data as T;
  },

  async update<T>(table: string, id: string, data: Partial<T>) {
    const { data: result, error } = await supabase
      .from(table)
      .update(data)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return result as T;
  },

  async delete(table: string, id: string) {
    const { error } = await supabase
      .from(table)
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  async list<T>(
    table: string,
    options?: {
      filter?: Record<string, any>;
      orderBy?: string;
      ascending?: boolean;
      limit?: number;
      offset?: number;
    }
  ) {
    let query = supabase.from(table).select('*');

    if (options?.filter) {
      Object.entries(options.filter).forEach(([key, value]) => {
        query = query.eq(key, value);
      });
    }

    if (options?.orderBy) {
      query = query.order(options.orderBy, { ascending: options.ascending ?? true });
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    if (options?.offset) {
      query = query.range(options.offset, (options.offset + (options.limit || 10)) - 1);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data as T[];
  },
};

// Storage helpers
export const storage = {
  // Upload file
  async upload(bucket: string, path: string, file: File | Blob) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });
    
    if (error) throw error;
    return data;
  },

  // Download file
  async download(bucket: string, path: string) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .download(path);
    
    if (error) throw error;
    return data;
  },

  // Get public URL
  getPublicUrl(bucket: string, path: string) {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);
    
    return data.publicUrl;
  },

  // Create signed URL
  async createSignedUrl(bucket: string, path: string, expiresIn: number = 3600) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .createSignedUrl(path, expiresIn);
    
    if (error) throw error;
    return data;
  },

  // Delete file
  async remove(bucket: string, paths: string[]) {
    const { error } = await supabase.storage
      .from(bucket)
      .remove(paths);
    
    if (error) throw error;
  },

  // List files
  async list(bucket: string, path?: string) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(path);
    
    if (error) throw error;
    return data;
  },
};

// Real-time helpers
export const realtime = {
  // Subscribe to table changes
  subscribeToTable<T>(
    table: string,
    callback: (payload: any) => void,
    filter?: string
  ) {
    let channel = supabase
      .channel(`public:${table}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table,
          filter,
        },
        callback
      );

    return channel.subscribe();
  },

  // Subscribe to user-specific changes
  subscribeToUserData<T>(
    table: string,
    userId: string,
    callback: (payload: any) => void
  ) {
    return this.subscribeToTable(table, callback, `user_id=eq.${userId}`);
  },

  // Unsubscribe from channel
  unsubscribe(subscription: any) {
    return supabase.removeChannel(subscription);
  },
};

// Error handling helper
export const handleSupabaseError = (error: any): string => {
  if (error?.message) {
    // Common Supabase error messages
    if (error.message.includes('Invalid login credentials')) {
      return 'Invalid email or password';
    }
    if (error.message.includes('Email not confirmed')) {
      return 'Please check your email and click the confirmation link';
    }
    if (error.message.includes('User already registered')) {
      return 'An account with this email already exists';
    }
    if (error.message.includes('Password should be at least')) {
      return 'Password must be at least 6 characters long';
    }
    if (error.message.includes('Unable to validate email address')) {
      return 'Please enter a valid email address';
    }
    if (error.message.includes('Row Level Security')) {
      return 'You do not have permission to access this resource';
    }
    
    return error.message;
  }
  
  return 'An unexpected error occurred';
};

// Type-safe database operations
export type SupabaseClient = typeof supabase;
export type SupabaseTable = keyof Database['public']['Tables'];

export default supabase;

