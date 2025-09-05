import React, { createContext, useContext, useEffect, useState } from 'react';
import { Location, GeolocationState } from '@/types';
import { toast } from 'react-hot-toast';

interface LocationContextType {
  location: Location | null;
  state: GeolocationState | null;
  isLoading: boolean;
  error: string | null;
  hasPermission: boolean;
  requestLocation: () => Promise<void>;
  watchLocation: () => void;
  stopWatching: () => void;
  clearLocation: () => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const useLocationContext = () => {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocationContext must be used within a LocationProvider');
  }
  return context;
};

interface LocationProviderProps {
  children: React.ReactNode;
}

export const LocationProvider: React.FC<LocationProviderProps> = ({ children }) => {
  const [location, setLocation] = useState<Location | null>(null);
  const [state, setState] = useState<GeolocationState | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(false);
  const [watchId, setWatchId] = useState<number | null>(null);

  // Check initial permission status
  useEffect(() => {
    checkPermissionStatus();
  }, []);

  const checkPermissionStatus = async () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    try {
      const permission = await navigator.permissions.query({ name: 'geolocation' });
      setHasPermission(permission.state === 'granted');
      
      permission.addEventListener('change', () => {
        setHasPermission(permission.state === 'granted');
        if (permission.state === 'denied') {
          setError('Location permission denied');
          clearLocation();
        }
      });
    } catch (err) {
      console.warn('Could not check geolocation permission:', err);
    }
  };

  const requestLocation = async (): Promise<void> => {
    if (!navigator.geolocation) {
      const errorMsg = 'Geolocation is not supported by this browser';
      setError(errorMsg);
      throw new Error(errorMsg);
    }

    setIsLoading(true);
    setError(null);

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const newLocation: Location = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: position.coords.accuracy,
              timestamp: Date.now(),
            };

            setLocation(newLocation);
            setHasPermission(true);
            
            // Reverse geocode to get state information
            await reverseGeocode(newLocation);
            
            setIsLoading(false);
            resolve();
          } catch (err) {
            const errorMsg = 'Failed to process location data';
            setError(errorMsg);
            setIsLoading(false);
            reject(new Error(errorMsg));
          }
        },
        (err) => {
          let errorMsg = 'Failed to get location';
          
          switch (err.code) {
            case err.PERMISSION_DENIED:
              errorMsg = 'Location permission denied by user';
              setHasPermission(false);
              break;
            case err.POSITION_UNAVAILABLE:
              errorMsg = 'Location information is unavailable';
              break;
            case err.TIMEOUT:
              errorMsg = 'Location request timed out';
              break;
            default:
              errorMsg = 'An unknown error occurred while retrieving location';
              break;
          }
          
          setError(errorMsg);
          setIsLoading(false);
          toast.error(errorMsg);
          reject(new Error(errorMsg));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000, // 5 minutes
        }
      );
    });
  };

  const watchLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser');
      return;
    }

    if (watchId !== null) {
      // Already watching
      return;
    }

    const id = navigator.geolocation.watchPosition(
      async (position) => {
        const newLocation: Location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: Date.now(),
        };

        setLocation(newLocation);
        setHasPermission(true);
        setError(null);
        
        // Update state information if location changed significantly
        if (!location || 
            Math.abs(location.latitude - newLocation.latitude) > 0.01 ||
            Math.abs(location.longitude - newLocation.longitude) > 0.01) {
          await reverseGeocode(newLocation);
        }
      },
      (err) => {
        let errorMsg = 'Failed to watch location';
        
        switch (err.code) {
          case err.PERMISSION_DENIED:
            errorMsg = 'Location permission denied';
            setHasPermission(false);
            break;
          case err.POSITION_UNAVAILABLE:
            errorMsg = 'Location information is unavailable';
            break;
          case err.TIMEOUT:
            errorMsg = 'Location request timed out';
            break;
        }
        
        setError(errorMsg);
        console.error('Geolocation watch error:', err);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000, // 1 minute
      }
    );

    setWatchId(id);
  };

  const stopWatching = () => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
  };

  const clearLocation = () => {
    setLocation(null);
    setState(null);
    setError(null);
    stopWatching();
  };

  const reverseGeocode = async (loc: Location) => {
    try {
      // Use a reverse geocoding service to get state information
      // For production, you'd use a proper service like Google Maps API
      // Here we'll use a simple approximation based on coordinates
      const stateInfo = await getStateFromCoordinates(loc.latitude, loc.longitude);
      setState(stateInfo);
    } catch (err) {
      console.warn('Failed to reverse geocode location:', err);
      // Don't set error for reverse geocoding failures as location still works
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopWatching();
    };
  }, []);

  const value: LocationContextType = {
    location,
    state,
    isLoading,
    error,
    hasPermission,
    requestLocation,
    watchLocation,
    stopWatching,
    clearLocation,
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
};

// Helper function to determine state from coordinates
// In production, this should use a proper reverse geocoding service
const getStateFromCoordinates = async (lat: number, lng: number): Promise<GeolocationState> => {
  // This is a simplified mapping - in production you'd use a proper geocoding API
  const stateMapping = [
    { name: 'California', code: 'CA', bounds: { north: 42.0, south: 32.5, east: -114.1, west: -124.4 } },
    { name: 'Texas', code: 'TX', bounds: { north: 36.5, south: 25.8, east: -93.5, west: -106.6 } },
    { name: 'Florida', code: 'FL', bounds: { north: 31.0, south: 24.4, east: -80.0, west: -87.6 } },
    { name: 'New York', code: 'NY', bounds: { north: 45.0, south: 40.5, east: -71.8, west: -79.8 } },
    // Add more states as needed
  ];

  for (const state of stateMapping) {
    if (lat >= state.bounds.south && lat <= state.bounds.north &&
        lng >= state.bounds.west && lng <= state.bounds.east) {
      return {
        state: state.name,
        country: 'United States',
        region: getRegionFromState(state.code),
      };
    }
  }

  // Default fallback
  return {
    state: 'Unknown',
    country: 'United States',
    region: 'Unknown',
  };
};

const getRegionFromState = (stateCode: string): string => {
  const regions: { [key: string]: string } = {
    'CA': 'West',
    'TX': 'South',
    'FL': 'South',
    'NY': 'Northeast',
    // Add more mappings as needed
  };
  
  return regions[stateCode] || 'Unknown';
};

