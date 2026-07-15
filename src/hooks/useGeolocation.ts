import { useState, useCallback } from 'react';
import { useWeatherStore } from '../store/weatherStore';

export const useGeolocation = () => {
  const [geoError, setGeoError] = useState<string | null>(null);
  const [isGeoLoading, setIsGeoLoading] = useState(false);
  const fetchWeatherByCoords = useWeatherStore((state) => state.fetchWeatherByCoords);

  const getPosition = (): Promise<GeolocationPosition> => {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      });
    });
  };

  const detectLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }

    setIsGeoLoading(true);
    setGeoError(null);

    try {
      const position = await getPosition();
      const { latitude, longitude } = position.coords;
      await fetchWeatherByCoords(latitude, longitude);
    } catch (error: unknown) {
      console.error('Geolocation error:', error);
      let errMsg = 'Failed to retrieve your location.';
      if (error instanceof GeolocationPositionError) {
        if (error.code === error.PERMISSION_DENIED) {
          errMsg = 'Location access denied. Please enable location permissions in your browser.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          errMsg = 'Location information is unavailable.';
        } else if (error.code === error.TIMEOUT) {
          errMsg = 'Location request timed out.';
        }
      }
      setGeoError(errMsg);
    } finally {
      setIsGeoLoading(false);
    }
  }, [fetchWeatherByCoords]);

  return { detectLocation, isGeoLoading, geoError, setGeoError };
};
