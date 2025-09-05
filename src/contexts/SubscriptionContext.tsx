import React, { createContext, useContext, useEffect, useState } from 'react';
import { SubscriptionDetails, SubscriptionTier } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'react-hot-toast';

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  features: string[];
  limits: {
    recordings: number;
    storage: number; // in bytes
    aiSummaries: number;
  };
  popular?: boolean;
}

interface SubscriptionContextType {
  currentPlan: SubscriptionPlan | null;
  availablePlans: SubscriptionPlan[];
  subscriptionDetails: SubscriptionDetails | null;
  isLoading: boolean;
  canUseFeature: (feature: string) => boolean;
  getRemainingQuota: (resource: string) => number;
  subscribe: (planId: string) => Promise<void>;
  cancelSubscription: () => Promise<void>;
  updateSubscription: (planId: string) => Promise<void>;
  checkUsageLimits: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const useSubscriptionContext = () => {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscriptionContext must be used within a SubscriptionProvider');
  }
  return context;
};

interface SubscriptionProviderProps {
  children: React.ReactNode;
}

export const SubscriptionProvider: React.FC<SubscriptionProviderProps> = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [currentPlan, setCurrentPlan] = useState<SubscriptionPlan | null>(null);
  const [subscriptionDetails, setSubscriptionDetails] = useState<SubscriptionDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const availablePlans: SubscriptionPlan[] = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      currency: 'USD',
      interval: 'month',
      features: [
        'Basic legal guides',
        'Up to 5 recordings per month',
        '100MB storage',
        'Basic incident summaries',
        'Community support',
      ],
      limits: {
        recordings: 5,
        storage: 100 * 1024 * 1024, // 100MB
        aiSummaries: 3,
      },
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 4.99,
      currency: 'USD',
      interval: 'month',
      features: [
        'All legal guides',
        'Unlimited recordings',
        '10GB storage',
        'Advanced AI summaries',
        'Offline access',
        'Priority support',
        'Multi-language support',
        'Advanced sharing options',
        'Legal document templates',
      ],
      limits: {
        recordings: -1, // unlimited
        storage: 10 * 1024 * 1024 * 1024, // 10GB
        aiSummaries: -1, // unlimited
      },
      popular: true,
    },
  ];

  // Load subscription details when user changes
  useEffect(() => {
    if (isAuthenticated && user) {
      loadSubscriptionDetails();
    } else {
      setCurrentPlan(availablePlans[0]); // Free plan for non-authenticated users
      setSubscriptionDetails(null);
    }
  }, [isAuthenticated, user]);

  const loadSubscriptionDetails = async () => {
    try {
      setIsLoading(true);

      if (!user) return;

      // Find current plan based on user's subscription status
      const plan = availablePlans.find(p => 
        p.id === user.subscriptionStatus || 
        (user.subscriptionStatus === 'free' && p.id === 'free') ||
        (user.subscriptionStatus === 'premium' && p.id === 'premium')
      ) || availablePlans[0];

      setCurrentPlan(plan);
      setSubscriptionDetails(user.subscriptionDetails || null);
    } catch (error) {
      console.error('Error loading subscription details:', error);
      toast.error('Failed to load subscription information');
    } finally {
      setIsLoading(false);
    }
  };

  const canUseFeature = (feature: string): boolean => {
    if (!currentPlan) return false;

    const featureMap: { [key: string]: boolean } = {
      'unlimited_recordings': currentPlan.limits.recordings === -1,
      'advanced_ai': currentPlan.id === 'premium',
      'offline_access': currentPlan.id === 'premium',
      'multi_language': currentPlan.id === 'premium',
      'priority_support': currentPlan.id === 'premium',
      'legal_templates': currentPlan.id === 'premium',
      'advanced_sharing': currentPlan.id === 'premium',
    };

    return featureMap[feature] || false;
  };

  const getRemainingQuota = (resource: string): number => {
    if (!currentPlan || !user) return 0;

    switch (resource) {
      case 'recordings':
        if (currentPlan.limits.recordings === -1) return -1; // unlimited
        return Math.max(0, currentPlan.limits.recordings - (user.usage?.recordingsThisMonth || 0));
      
      case 'storage':
        if (currentPlan.limits.storage === -1) return -1; // unlimited
        return Math.max(0, currentPlan.limits.storage - (user.usage?.storageUsed || 0));
      
      case 'ai_summaries':
        if (currentPlan.limits.aiSummaries === -1) return -1; // unlimited
        return Math.max(0, currentPlan.limits.aiSummaries - (user.usage?.aiSummariesThisMonth || 0));
      
      default:
        return 0;
    }
  };

  const subscribe = async (planId: string): Promise<void> => {
    try {
      setIsLoading(true);

      if (!user) {
        throw new Error('Must be logged in to subscribe');
      }

      const plan = availablePlans.find(p => p.id === planId);
      if (!plan) {
        throw new Error('Invalid plan selected');
      }

      if (plan.id === 'free') {
        // Downgrade to free
        await updateUserSubscription('free', null);
        toast.success('Downgraded to free plan');
        return;
      }

      // For premium subscription, you would integrate with a payment processor
      // like Stripe, PayPal, or crypto payments here
      
      // Mock subscription process
      const mockSubscriptionDetails: SubscriptionDetails = {
        planId: plan.id,
        planName: plan.name,
        price: plan.price,
        currency: plan.currency,
        billingCycle: plan.interval === 'month' ? 'monthly' : 'yearly',
        startDate: new Date(),
        autoRenew: true,
        features: plan.features,
      };

      await updateUserSubscription('premium', mockSubscriptionDetails);
      toast.success(`Successfully subscribed to ${plan.name}!`);
    } catch (error: any) {
      console.error('Subscription error:', error);
      toast.error(error.message || 'Failed to subscribe');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const cancelSubscription = async (): Promise<void> => {
    try {
      setIsLoading(true);

      if (!user || !subscriptionDetails) {
        throw new Error('No active subscription to cancel');
      }

      // In production, you would call your payment processor's API to cancel
      // the subscription and handle the cancellation logic
      
      const updatedDetails: SubscriptionDetails = {
        ...subscriptionDetails,
        cancelledAt: new Date(),
        autoRenew: false,
      };

      await updateUserSubscription(user.subscriptionStatus, updatedDetails);
      toast.success('Subscription cancelled successfully');
    } catch (error: any) {
      console.error('Cancellation error:', error);
      toast.error(error.message || 'Failed to cancel subscription');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateSubscription = async (planId: string): Promise<void> => {
    try {
      setIsLoading(true);

      if (!user) {
        throw new Error('Must be logged in to update subscription');
      }

      const plan = availablePlans.find(p => p.id === planId);
      if (!plan) {
        throw new Error('Invalid plan selected');
      }

      // Handle plan changes
      if (plan.id === currentPlan?.id) {
        toast.info('You are already on this plan');
        return;
      }

      const updatedDetails: SubscriptionDetails = subscriptionDetails ? {
        ...subscriptionDetails,
        planId: plan.id,
        planName: plan.name,
        price: plan.price,
        features: plan.features,
      } : {
        planId: plan.id,
        planName: plan.name,
        price: plan.price,
        currency: plan.currency,
        billingCycle: 'monthly',
        startDate: new Date(),
        autoRenew: true,
        features: plan.features,
      };

      await updateUserSubscription(plan.id as SubscriptionTier, updatedDetails);
      toast.success(`Successfully updated to ${plan.name}!`);
    } catch (error: any) {
      console.error('Update subscription error:', error);
      toast.error(error.message || 'Failed to update subscription');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserSubscription = async (
    tier: SubscriptionTier, 
    details: SubscriptionDetails | null
  ) => {
    // In a real app, this would update the user's subscription in your backend
    // For now, we'll just update the local state
    
    // You would typically make an API call here to update the user's subscription
    // await api.updateUserSubscription(user.userId, { subscriptionStatus: tier, subscriptionDetails: details });
    
    // Update local state
    const plan = availablePlans.find(p => p.id === tier);
    if (plan) {
      setCurrentPlan(plan);
      setSubscriptionDetails(details);
    }
  };

  const checkUsageLimits = async (): Promise<void> => {
    if (!user || !currentPlan) return;

    const recordingsRemaining = getRemainingQuota('recordings');
    const storageRemaining = getRemainingQuota('storage');
    const aiSummariesRemaining = getRemainingQuota('ai_summaries');

    // Warn users when approaching limits
    if (recordingsRemaining !== -1 && recordingsRemaining <= 1) {
      toast.error('You\'re approaching your recording limit. Consider upgrading to Premium for unlimited recordings.');
    }

    if (storageRemaining !== -1 && storageRemaining < 10 * 1024 * 1024) { // Less than 10MB
      toast.error('You\'re running low on storage space. Consider upgrading to Premium for more storage.');
    }

    if (aiSummariesRemaining !== -1 && aiSummariesRemaining <= 0) {
      toast.error('You\'ve reached your AI summary limit for this month. Upgrade to Premium for unlimited summaries.');
    }
  };

  const value: SubscriptionContextType = {
    currentPlan,
    availablePlans,
    subscriptionDetails,
    isLoading,
    canUseFeature,
    getRemainingQuota,
    subscribe,
    cancelSubscription,
    updateSubscription,
    checkUsageLimits,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
};

