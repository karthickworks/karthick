import { create } from 'zustand';
import { WeatherStore, SearchHistoryItem, CurrentWeather, ForecastDay, HourlyForecast, AirQuality, TempUnit } from '../types/weather';
import { weatherApi } from '../services/weatherApi';
import { storage } from '../utils/storage';
import { STORAGE_KEYS, MAX_RECENT_SEARCHES } from '../utils/constants';

// Initial state loaded from LocalStorage or defaults
const initialTheme = storage.get<'light' | 'dark'>(STORAGE_KEYS.THEME, 'dark');
const initialRecentSearches = storage.get<SearchHistoryItem[]>(STORAGE_KEYS.RECENT_SEARCHES, []);
const initialFavorites = storage.get<SearchHistoryItem[]>(STORAGE_KEYS.FAVORITES, []);
const initialUnit = storage.get<TempUnit>(STORAGE_KEYS.UNIT, 'C');
const initialLastCity = storage.get<string>(STORAGE_KEYS.LAST_CITY, '');

// Ensure document has the correct theme class initially
if (initialTheme === 'dark') {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
}

export const useWeatherStore = create<WeatherStore>((set, get) => ({
  currentCity: initialLastCity,
  currentWeather: null,
  forecast: null,
  hourlyForecast: null,
  airQuality: null,
  isLoading: false,
  error: null,
  theme: initialTheme,
  recentSearches: initialRecentSearches,
  favorites: initialFavorites,
  unit: initialUnit,

  setCity: (city: string) => set({ currentCity: city }),

  fetchWeatherByCity: async (city: string) => {
    if (!city.trim()) {
      set({ error: 'Please enter a city name.' });
      return;
    }

    set({ isLoading: true, error: null });
    try {
      // 1. Get current weather (which gives coordinates)
      const currentWeather = await weatherApi.getCurrentWeather(city);
      const { lat, lon } = currentWeather;
      
      // 2. Fetch forecast and air quality concurrently using coordinates
      const [forecastData, airQuality] = await Promise.all([
        weatherApi.getForecast(lat, lon),
        weatherApi.getAirQuality(lat, lon).catch((err) => {
          console.error("Air Quality API failed:", err);
          return null; // fallback gracefully if AQI is not available
        })
      ]);

      set({
        currentCity: currentWeather.city,
        currentWeather,
        forecast: forecastData.forecast,
        hourlyForecast: forecastData.hourly,
        airQuality,
        isLoading: false,
        error: null,
      });

      // Update storage and recent searches
      storage.set(STORAGE_KEYS.LAST_CITY, currentWeather.city);
      
      const searchItem: SearchHistoryItem = {
        id: `${lat}-${lon}-${Date.now()}`,
        city: currentWeather.city,
        country: currentWeather.country,
        lat,
        lon,
        timestamp: Date.now(),
      };
      
      get().addRecentSearch(searchItem);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to fetch weather data.';
      set({ isLoading: false, error: errorMsg });
    }
  },

  fetchWeatherByCoords: async (lat: number, lon: number) => {
    set({ isLoading: true, error: null });
    try {
      // 1. Get current weather by coordinates
      const currentWeather = await weatherApi.getWeatherByCoords(lat, lon);
      
      // 2. Fetch forecast and air quality concurrently
      const [forecastData, airQuality] = await Promise.all([
        weatherApi.getForecast(lat, lon),
        weatherApi.getAirQuality(lat, lon).catch((err) => {
          console.error("Air Quality API failed:", err);
          return null;
        })
      ]);

      set({
        currentCity: currentWeather.city,
        currentWeather,
        forecast: forecastData.forecast,
        hourlyForecast: forecastData.hourly,
        airQuality,
        isLoading: false,
        error: null,
      });

      // Update storage and recent searches
      storage.set(STORAGE_KEYS.LAST_CITY, currentWeather.city);

      const searchItem: SearchHistoryItem = {
        id: `${lat}-${lon}-${Date.now()}`,
        city: currentWeather.city,
        country: currentWeather.country,
        lat,
        lon,
        timestamp: Date.now(),
      };
      
      get().addRecentSearch(searchItem);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to fetch weather by location.';
      set({ isLoading: false, error: errorMsg });
    }
  },

  toggleTheme: () => {
    const currentTheme = get().theme;
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    set({ theme: newTheme });
    storage.set(STORAGE_KEYS.THEME, newTheme);
  },

  toggleUnit: () => {
    const currentUnit = get().unit;
    const newUnit = currentUnit === 'C' ? 'F' : 'C';
    set({ unit: newUnit });
    storage.set(STORAGE_KEYS.UNIT, newUnit);
  },

  addRecentSearch: (item: SearchHistoryItem) => {
    const currentSearches = get().recentSearches;
    // Filter out duplicates (based on city name case-insensitive)
    const filtered = currentSearches.filter(
      (s) => s.city.toLowerCase() !== item.city.toLowerCase()
    );
    
    const updated = [item, ...filtered].slice(0, MAX_RECENT_SEARCHES);
    set({ recentSearches: updated });
    storage.set(STORAGE_KEYS.RECENT_SEARCHES, updated);
  },

  clearRecentSearches: () => {
    set({ recentSearches: [] });
    storage.set(STORAGE_KEYS.RECENT_SEARCHES, []);
  },

  addFavorite: (item: SearchHistoryItem) => {
    const currentFavorites = get().favorites;
    if (currentFavorites.some((f) => f.city.toLowerCase() === item.city.toLowerCase())) {
      return; // Already favorite
    }
    const updated = [...currentFavorites, item];
    set({ favorites: updated });
    storage.set(STORAGE_KEYS.FAVORITES, updated);
  },

  removeFavorite: (id: string) => {
    const updated = get().favorites.filter((f) => f.id !== id);
    set({ favorites: updated });
    storage.set(STORAGE_KEYS.FAVORITES, updated);
  },

  clearError: () => set({ error: null }),
}));
