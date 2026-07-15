import { useEffect, useCallback } from 'react';
import { useWeatherStore } from '../store/weatherStore';

export const useWeather = () => {
  const {
    currentCity,
    currentWeather,
    forecast,
    hourlyForecast,
    airQuality,
    isLoading,
    error,
    theme,
    recentSearches,
    favorites,
    unit,
    fetchWeatherByCity,
    fetchWeatherByCoords,
    toggleTheme,
    toggleUnit,
    addFavorite,
    removeFavorite,
    clearError,
  } = useWeatherStore();

  // Load weather for the last searched city or default to a popular city
  useEffect(() => {
    if (!currentWeather && !isLoading) {
      const cityToFetch = currentCity || 'New York';
      fetchWeatherByCity(cityToFetch);
    }
  }, [currentCity, currentWeather, fetchWeatherByCity, isLoading]);

  const searchCity = useCallback(
    async (city: string) => {
      if (city.trim()) {
        await fetchWeatherByCity(city);
      }
    },
    [fetchWeatherByCity]
  );

  return {
    city: currentCity,
    weather: currentWeather,
    forecast,
    hourly: hourlyForecast,
    airQuality,
    isLoading,
    error,
    theme,
    recentSearches,
    favorites,
    unit,
    searchCity,
    fetchWeatherByCoords,
    toggleTheme,
    toggleUnit,
    addFavorite,
    removeFavorite,
    clearError,
  };
};
