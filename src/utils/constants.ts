export const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const DEFAULT_CITIES = [
  { name: 'New York', country: 'US', lat: 40.7128, lon: -74.006 },
  { name: 'London', country: 'GB', lat: 51.5074, lon: -0.1278 },
  { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 },
  { name: 'Sydney', country: 'AU', lat: -33.8688, lon: 151.2093 },
  { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 },
];

export const STORAGE_KEYS = {
  THEME: 'atmosphere_theme',
  RECENT_SEARCHES: 'atmosphere_recent_searches',
  FAVORITES: 'atmosphere_favorites',
  LAST_CITY: 'atmosphere_last_city',
  UNIT: 'atmosphere_unit',
};

export const API_TIMEOUT = 10000; // 10 seconds
export const MAX_RECENT_SEARCHES = 5;
