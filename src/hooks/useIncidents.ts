import { useState, useEffect } from 'react';
import { Incident, CreateIncidentRequest, IncidentAnalytics } from '@/types';
import { useAuth } from './useAuth';
import { dbHelpers } from '@/lib/supabase';

interface UseIncidentsReturn {
  incidents: Incident[];
  loading: boolean;
  error: string | null;
  stats: IncidentAnalytics | null;
  refetch: () => Promise<void>;
  createIncident: (data: CreateIncidentRequest) => Promise<Incident>;
  updateIncident: (id: string, updates: Partial<Incident>) => Promise<void>;
  deleteIncident: (id: string) => Promise<void>;
}

export const useIncidents = (): UseIncidentsReturn => {
  const { user, isAuthenticated } = useAuth();
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<IncidentAnalytics | null>(null);

  const fetchIncidents = async () => {
    if (!isAuthenticated || !user) {
      setIncidents([]);
      setStats(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data = await dbHelpers.getIncidentsByUser(user.userId);
      setIncidents(data || []);

      // Calculate stats
      if (data) {
        const analytics: IncidentAnalytics = {
          totalIncidents: data.length,
          incidentsByCategory: data.reduce((acc, incident) => {
            acc[incident.category as keyof typeof acc] = (acc[incident.category as keyof typeof acc] || 0) + 1;
            return acc;
          }, {} as any),
          incidentsByStatus: data.reduce((acc, incident) => {
            acc[incident.status as keyof typeof acc] = (acc[incident.status as keyof typeof acc] || 0) + 1;
            return acc;
          }, {} as any),
          incidentsByMonth: [], // Would need more complex calculation
          averageRecordingDuration: 0, // Would need to calculate from media files
          totalStorageUsed: data.reduce((acc, incident) => {
            return acc + (incident.mediaFiles?.reduce((sum, file) => sum + (file.size || 0), 0) || 0);
          }, 0),
          mostActiveLocations: [], // Would need more complex calculation
          sharingStats: {
            totalShares: data.reduce((acc, incident) => acc + (incident.shares?.length || 0), 0),
            sharesByPlatform: {},
            averageViewsPerShare: 0,
          },
        };
        setStats(analytics);
      }
    } catch (err: any) {
      console.error('Error fetching incidents:', err);
      setError(err.message || 'Failed to fetch incidents');
    } finally {
      setLoading(false);
    }
  };

  const createIncident = async (data: CreateIncidentRequest): Promise<Incident> => {
    if (!user) throw new Error('User not authenticated');

    try {
      const incidentData = {
        incidentId: crypto.randomUUID(),
        userId: user.userId,
        recordedAt: new Date().toISOString(),
        latitude: data.location.latitude,
        longitude: data.location.longitude,
        title: data.title,
        description: data.description,
        category: data.category,
        priority: data.priority || 'medium',
        status: 'recording',
        locationDetails: {
          accuracy: data.location.accuracy,
          source: 'gps',
          timestamp: new Date(),
        },
        mediaFiles: [],
        shares: [],
        collaborators: [],
        evidenceQuality: 'fair',
        legalRelevance: {
          score: 5,
          factors: [],
          suggestedActions: [],
          relatedLaws: [],
          jurisdiction: 'unknown',
          assessedAt: new Date(),
          assessedBy: 'user',
        },
        metadata: {
          deviceInfo: {
            platform: navigator.platform,
            os: navigator.platform,
            osVersion: 'unknown',
            browser: navigator.userAgent.split(' ').pop() || 'unknown',
            browserVersion: 'unknown',
            screenResolution: `${screen.width}x${screen.height}`,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            language: navigator.language,
          },
          appVersion: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
          recordingSettings: {
            audioQuality: 'medium',
            codec: 'webm',
            duration: 0,
            fileSize: 0,
          },
          environmentalFactors: {
            timeOfDay: getTimeOfDay(),
          },
          userAgent: navigator.userAgent,
          sessionId: crypto.randomUUID(),
        },
        isPrivate: data.isPrivate || false,
        encryptionEnabled: data.encryptionEnabled || true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const newIncident = await dbHelpers.createIncident(incidentData);
      setIncidents(prev => [newIncident, ...prev]);
      
      return newIncident;
    } catch (err: any) {
      console.error('Error creating incident:', err);
      throw new Error(err.message || 'Failed to create incident');
    }
  };

  const updateIncident = async (id: string, updates: Partial<Incident>): Promise<void> => {
    try {
      const updatedIncident = await dbHelpers.updateIncident(id, {
        ...updates,
        updatedAt: new Date().toISOString(),
      });

      setIncidents(prev => 
        prev.map(incident => 
          incident.incidentId === id ? updatedIncident : incident
        )
      );
    } catch (err: any) {
      console.error('Error updating incident:', err);
      throw new Error(err.message || 'Failed to update incident');
    }
  };

  const deleteIncident = async (id: string): Promise<void> => {
    try {
      await dbHelpers.updateIncident(id, {
        deletedAt: new Date().toISOString(),
      });

      setIncidents(prev => prev.filter(incident => incident.incidentId !== id));
    } catch (err: any) {
      console.error('Error deleting incident:', err);
      throw new Error(err.message || 'Failed to delete incident');
    }
  };

  const refetch = async () => {
    await fetchIncidents();
  };

  useEffect(() => {
    fetchIncidents();
  }, [isAuthenticated, user]);

  return {
    incidents,
    loading,
    error,
    stats,
    refetch,
    createIncident,
    updateIncident,
    deleteIncident,
  };
};

// Hook for getting a single incident
export const useIncident = (incidentId: string | null) => {
  const [incident, setIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!incidentId) {
      setIncident(null);
      return;
    }

    const fetchIncident = async () => {
      try {
        setLoading(true);
        setError(null);

        // In a real app, you'd have a getIncidentById function
        // For now, we'll simulate it
        const data = null; // await dbHelpers.getIncidentById(incidentId);
        setIncident(data);
      } catch (err: any) {
        console.error('Error fetching incident:', err);
        setError(err.message || 'Failed to fetch incident');
      } finally {
        setLoading(false);
      }
    };

    fetchIncident();
  }, [incidentId]);

  return { incident, loading, error };
};

// Helper function to determine time of day
const getTimeOfDay = (): 'morning' | 'afternoon' | 'evening' | 'night' => {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'afternoon';
  if (hour >= 18 && hour < 22) return 'evening';
  return 'night';
};

