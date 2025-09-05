import { useState, useEffect } from 'react';
import { LegalGuide, LegalGuideSearchParams } from '@/types';
import { dbHelpers } from '@/lib/supabase';

interface UseLegalGuidesOptions extends LegalGuideSearchParams {
  enabled?: boolean;
}

interface UseLegalGuidesReturn {
  guides: LegalGuide[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  hasMore: boolean;
  loadMore: () => Promise<void>;
}

export const useLegalGuides = (options: UseLegalGuidesOptions = {}): UseLegalGuidesReturn => {
  const [guides, setGuides] = useState<LegalGuide[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);

  const {
    enabled = true,
    state,
    language = 'en',
    category,
    limit = 10,
    ...searchParams
  } = options;

  const fetchGuides = async (reset = false) => {
    if (!enabled) return;

    try {
      setLoading(true);
      setError(null);

      const currentOffset = reset ? 0 : offset;
      
      const data = await dbHelpers.getLegalGuides({
        state,
        language,
        category,
        limit,
        offset: currentOffset,
      });

      if (reset) {
        setGuides(data || []);
        setOffset(limit);
      } else {
        setGuides(prev => [...prev, ...(data || [])]);
        setOffset(prev => prev + limit);
      }

      setHasMore((data?.length || 0) === limit);
    } catch (err: any) {
      console.error('Error fetching legal guides:', err);
      setError(err.message || 'Failed to fetch legal guides');
    } finally {
      setLoading(false);
    }
  };

  const refetch = async () => {
    setOffset(0);
    await fetchGuides(true);
  };

  const loadMore = async () => {
    if (!loading && hasMore) {
      await fetchGuides(false);
    }
  };

  useEffect(() => {
    fetchGuides(true);
  }, [enabled, state, language, category]);

  return {
    guides,
    loading,
    error,
    refetch,
    hasMore,
    loadMore,
  };
};

// Hook for getting a single legal guide
export const useLegalGuide = (guideId: string | null) => {
  const [guide, setGuide] = useState<LegalGuide | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!guideId) {
      setGuide(null);
      return;
    }

    const fetchGuide = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await dbHelpers.getLegalGuideById(guideId);
        setGuide(data);
      } catch (err: any) {
        console.error('Error fetching legal guide:', err);
        setError(err.message || 'Failed to fetch legal guide');
      } finally {
        setLoading(false);
      }
    };

    fetchGuide();
  }, [guideId]);

  return { guide, loading, error };
};

