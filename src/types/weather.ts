export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  city: string;
  country: string;
  lat: number;
  lon: number;
  temp: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  pressure: number;
  visibility: number;
  windSpeed: number;
  windDeg: number;
  clouds: number;
  sunrise: number; // UTC timestamp
  sunset: number; // UTC timestamp
  condition: WeatherCondition;
  dt: number; // UTC timestamp
  timezone: number;
}

export interface HourlyForecast {
  time: string; // Formatted time (e.g., "09:00 AM")
  temp: number;
  condition: WeatherCondition;
  dt: number;
}

export interface ForecastDay {
  date: string; // E.g., "Monday, Jul 16"
  dayName: string; // E.g., "Mon"
  tempMax: number;
  tempMin: number;
  humidity: number;
  condition: WeatherCondition;
  hourly: HourlyForecast[];
}

export interface AirQuality {
  aqi: number; // 1-5 (1 = Good, 5 = Very Poor)
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  so2: number;
}

export interface SearchHistoryItem {
  id: string;
  city: string;
  country: string;
  lat: number;
  lon: number;
  timestamp: number;
}

export type TempUnit = 'C' | 'F';

export interface WeatherStore {
  currentCity: string;
  currentWeather: CurrentWeather | null;
  forecast: ForecastDay[] | null;
  hourlyForecast: HourlyForecast[] | null;
  airQuality: AirQuality | null;
  isLoading: boolean;
  error: string | null;
  theme: 'light' | 'dark';
  recentSearches: SearchHistoryItem[];
  favorites: SearchHistoryItem[];
  unit: TempUnit;
  
  // Actions
  setCity: (city: string) => void;
  fetchWeatherByCity: (city: string) => Promise<void>;
  fetchWeatherByCoords: (lat: number, lon: number) => Promise<void>;
  toggleTheme: () => void;
  toggleUnit: () => void;
  addRecentSearch: (item: SearchHistoryItem) => void;
  clearRecentSearches: () => void;
  addFavorite: (item: SearchHistoryItem) => void;
  removeFavorite: (id: string) => void;
  clearError: () => void;
}
