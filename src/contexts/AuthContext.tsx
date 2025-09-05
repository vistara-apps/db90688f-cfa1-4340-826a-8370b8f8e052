import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, AuthUser, UserSession, LoginRequest, RegisterRequest } from '@/types';
import { supabase } from '@/lib/supabase';
import { toast } from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  authUser: AuthUser | null;
  session: UserSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (userData: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [session, setSession] = useState<UserSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user && !!authUser && !!session;

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const { data: { session: supabaseSession } } = await supabase.auth.getSession();
        
        if (supabaseSession?.user) {
          await loadUserProfile(supabaseSession.user.id);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        toast.error('Failed to initialize authentication');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, supabaseSession) => {
        if (event === 'SIGNED_IN' && supabaseSession?.user) {
          await loadUserProfile(supabaseSession.user.id);
        } else if (event === 'SIGNED_OUT') {
          clearAuthState();
        } else if (event === 'TOKEN_REFRESHED' && supabaseSession?.user) {
          await updateSession(supabaseSession);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const loadUserProfile = async (userId: string) => {
    try {
      setIsLoading(true);
      
      // Fetch user profile from Supabase
      const { data: profile, error } = await supabase
        .from('users')
        .select('*')
        .eq('userId', userId)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          // User profile doesn't exist, create one
          await createUserProfile(userId);
          return;
        }
        throw error;
      }

      // Get current Supabase session
      const { data: { session: supabaseSession } } = await supabase.auth.getSession();
      
      if (supabaseSession?.user) {
        const mappedUser: User = {
          userId: profile.userId,
          createdAt: new Date(profile.createdAt),
          subscriptionStatus: profile.subscriptionStatus || 'free',
          preferredLanguage: profile.preferredLanguage || 'en',
          email: supabaseSession.user.email,
          displayName: profile.displayName || supabaseSession.user.user_metadata?.full_name,
          avatar: profile.avatar || supabaseSession.user.user_metadata?.avatar_url,
          preferences: profile.preferences || getDefaultPreferences(),
          subscriptionDetails: profile.subscriptionDetails,
          usage: profile.usage || getDefaultUsage(),
          profileComplete: profile.profileComplete || false,
          onboardingComplete: profile.onboardingComplete || false,
          lastLoginAt: profile.lastLoginAt ? new Date(profile.lastLoginAt) : undefined,
          emailVerified: supabaseSession.user.email_confirmed_at !== null,
          phoneVerified: profile.phoneVerified || false,
          defaultLocation: profile.defaultLocation,
          privacySettings: profile.privacySettings || getDefaultPrivacySettings(),
        };

        const mappedAuthUser: AuthUser = {
          id: supabaseSession.user.id,
          email: supabaseSession.user.email!,
          emailVerified: supabaseSession.user.email_confirmed_at !== null,
          displayName: mappedUser.displayName,
          avatar: mappedUser.avatar,
          role: profile.role || 'user',
          permissions: profile.permissions || [],
        };

        const mappedSession: UserSession = {
          user: mappedAuthUser,
          accessToken: supabaseSession.access_token,
          refreshToken: supabaseSession.refresh_token,
          expiresAt: new Date(supabaseSession.expires_at! * 1000),
          sessionId: supabaseSession.user.id,
        };

        setUser(mappedUser);
        setAuthUser(mappedAuthUser);
        setSession(mappedSession);

        // Update last login time
        await supabase
          .from('users')
          .update({ lastLoginAt: new Date().toISOString() })
          .eq('userId', userId);
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
      toast.error('Failed to load user profile');
      clearAuthState();
    } finally {
      setIsLoading(false);
    }
  };

  const createUserProfile = async (userId: string) => {
    try {
      const { data: { session: supabaseSession } } = await supabase.auth.getSession();
      
      if (!supabaseSession?.user) {
        throw new Error('No active session');
      }

      const newUser = {
        userId,
        createdAt: new Date().toISOString(),
        subscriptionStatus: 'free',
        preferredLanguage: 'en',
        displayName: supabaseSession.user.user_metadata?.full_name || null,
        avatar: supabaseSession.user.user_metadata?.avatar_url || null,
        preferences: getDefaultPreferences(),
        usage: getDefaultUsage(),
        profileComplete: false,
        onboardingComplete: false,
        emailVerified: supabaseSession.user.email_confirmed_at !== null,
        phoneVerified: false,
        privacySettings: getDefaultPrivacySettings(),
        role: 'user',
        permissions: [],
      };

      const { error } = await supabase
        .from('users')
        .insert([newUser]);

      if (error) throw error;

      // Reload the profile
      await loadUserProfile(userId);
    } catch (error) {
      console.error('Error creating user profile:', error);
      toast.error('Failed to create user profile');
      throw error;
    }
  };

  const updateSession = async (supabaseSession: any) => {
    if (session && authUser) {
      const updatedSession: UserSession = {
        ...session,
        accessToken: supabaseSession.access_token,
        refreshToken: supabaseSession.refresh_token,
        expiresAt: new Date(supabaseSession.expires_at! * 1000),
      };
      setSession(updatedSession);
    }
  };

  const clearAuthState = () => {
    setUser(null);
    setAuthUser(null);
    setSession(null);
  };

  const login = async (credentials: LoginRequest) => {
    try {
      setIsLoading(true);
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      });

      if (error) throw error;

      if (data.user) {
        await loadUserProfile(data.user.id);
        toast.success('Successfully logged in!');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      toast.error(error.message || 'Failed to log in');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterRequest) => {
    try {
      setIsLoading(true);

      if (userData.password !== userData.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      const { data, error } = await supabase.auth.signUp({
        email: userData.email,
        password: userData.password,
        options: {
          data: {
            full_name: userData.displayName,
            preferred_language: userData.preferredLanguage,
            accepted_terms: userData.acceptedTerms,
            accepted_privacy: userData.acceptedPrivacy,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        toast.success('Account created successfully! Please check your email to verify your account.');
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      toast.error(error.message || 'Failed to create account');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      clearAuthState();
      toast.success('Successfully logged out');
    } catch (error: any) {
      console.error('Logout error:', error);
      toast.error(error.message || 'Failed to log out');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    try {
      if (!user) throw new Error('No user logged in');

      setIsLoading(true);

      const { error } = await supabase
        .from('users')
        .update(updates)
        .eq('userId', user.userId);

      if (error) throw error;

      // Update local state
      setUser(prev => prev ? { ...prev, ...updates } : null);
      toast.success('Profile updated successfully');
    } catch (error: any) {
      console.error('Profile update error:', error);
      toast.error(error.message || 'Failed to update profile');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const refreshSession = async () => {
    try {
      const { data, error } = await supabase.auth.refreshSession();
      if (error) throw error;

      if (data.session) {
        await updateSession(data.session);
      }
    } catch (error: any) {
      console.error('Session refresh error:', error);
      toast.error('Session expired. Please log in again.');
      await logout();
    }
  };

  const value: AuthContextType = {
    user,
    authUser,
    session,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    refreshSession,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Helper functions for default values
const getDefaultPreferences = () => ({
  theme: 'dark' as const,
  notifications: {
    email: true,
    push: true,
    sms: false,
    legalUpdates: true,
    securityAlerts: true,
    marketingEmails: false,
  },
  recording: {
    autoSave: true,
    quality: 'medium' as const,
    maxDuration: 30,
    includeLocation: true,
    autoTranscribe: false,
  },
  sharing: {
    defaultPlatforms: [],
    includeLocation: false,
    includeTimestamp: true,
    autoGenerateSummary: true,
  },
  accessibility: {
    fontSize: 'medium' as const,
    highContrast: false,
    reduceMotion: false,
    screenReader: false,
    voiceCommands: false,
  },
});

const getDefaultUsage = () => ({
  recordingsCount: 0,
  recordingsThisMonth: 0,
  storageUsed: 0,
  storageLimit: 1024 * 1024 * 100, // 100MB for free tier
  aiSummariesGenerated: 0,
  aiSummariesThisMonth: 0,
  lastActiveAt: new Date(),
  totalSessions: 0,
  averageSessionDuration: 0,
});

const getDefaultPrivacySettings = () => ({
  profileVisibility: 'private' as const,
  shareUsageData: false,
  allowAnalytics: true,
  dataRetentionPeriod: 365,
  autoDeleteRecordings: false,
  encryptRecordings: true,
});

