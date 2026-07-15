import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { OPENWEATHER_BASE_URL, API_TIMEOUT } from '../utils/constants';
import { CurrentWeather, ForecastDay, HourlyForecast, AirQuality } from '../types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

const api: AxiosInstance = axios.create({
  baseURL: OPENWEATHER_BASE_URL,
  timeout: API_TIMEOUT,
});

// Request interceptor to automatically inject the API Key into every request
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (!API_KEY) {
      console.warn('VITE_OPENWEATHER_API_KEY is not defined in the environment variables.');
    }
    config.params = {
      ...config.params,
      appid: API_KEY,
      units: 'metric', // Use metric (Celsius, m/s) by default
    };
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Axios response interceptor with retry mechanism
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as InternalAxiosRequestConfig & { _retryCount?: number };
    
    // Retry details
    const maxRetries = 2;
    const retryDelay = 1000; // 1 second
    
    // If it's a network error or a 5xx server error, and we haven't reached max retries, retry
    if (
      config && 
      (error.code === 'ECONNABORTED' || !error.response || (error.response.status >= 500 && error.response.status < 600)) &&
      (config._retryCount ?? 0) < maxRetries
    ) {
      config._retryCount = (config._retryCount ?? 0) + 1;
      
      // Delay before retrying
      await new Promise((resolve) => setTimeout(resolve, retryDelay));
      
      console.log(`Retrying request to ${config.url} (Attempt ${config._retryCount}/${maxRetries})`);
      return api(config);
    }
    
    // Process error message
    let errorMessage = 'An unexpected error occurred.';
    if (!navigator.onLine) {
      errorMessage = 'No internet connection. Please check your network settings.';
    } else if (error.code === 'ECONNABORTED') {
      errorMessage = 'Request timed out. Please try again.';
    } else if (error.response) {
      const status = error.response.status;
      if (status === 404) {
        errorMessage = 'City not found. Please check the spelling and try again.';
      } else if (status === 401) {
        errorMessage = 'Invalid API Key. Please verify your OpenWeather credentials.';
      } else if (status === 429) {
        errorMessage = 'API rate limit exceeded. Please try again later.';
      } else {
        const data = error.response.data as { message?: string } | undefined;
        errorMessage = data?.message || `Server error (${status}). Please try again.`;
      }
    }
    
    return Promise.reject(new Error(errorMessage));
  }
);

// Helper to transform raw OpenWeather current weather response into CurrentWeather interface
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapCurrentWeather = (raw: any): CurrentWeather => {
  return {
    city: raw.name,
    country: raw.sys.country,
    lat: raw.coord.lat,
    lon: raw.coord.lon,
    temp: raw.main.temp,
    feelsLike: raw.main.feels_like,
    tempMin: raw.main.temp_min,
    tempMax: raw.main.temp_max,
    humidity: raw.main.humidity,
    pressure: raw.main.pressure,
    visibility: raw.visibility,
    windSpeed: raw.wind.speed,
    windDeg: raw.wind.deg,
    clouds: raw.clouds.all,
    sunrise: raw.sys.sunrise,
    sunset: raw.sys.sunset,
    condition: {
      id: raw.weather[0].id,
      main: raw.weather[0].main,
      description: raw.weather[0].description,
      icon: raw.weather[0].icon,
    },
    dt: raw.dt,
    timezone: raw.timezone,
  };
};

// Helper to process raw 5-day / 3-hour forecast response into ForecastDay[] & HourlyForecast[]
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const processForecastData = (raw: any): { forecast: ForecastDay[]; hourly: HourlyForecast[] } => {
  const list = raw.list;
  const timezoneOffset = raw.city.timezone;
  
  // 1. Process Hourly Forecast (take first 8 entries, representing next 24 hours)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const hourly: HourlyForecast[] = list.slice(0, 12).map((item: any) => {
    // Format hour string (e.g. 03:00 PM) in the target timezone
    const date = new Date((item.dt + timezoneOffset) * 1000);
    const timeOptions: Intl.DateTimeFormatOptions = {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'UTC',
    };
    const timeStr = new Intl.DateTimeFormat('en-US', timeOptions).format(date);
    
    return {
      time: timeStr,
      temp: item.main.temp,
      condition: {
        id: item.weather[0].id,
        main: item.weather[0].main,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
      },
      dt: item.dt,
    };
  });

  // 2. Process Daily Forecast (group items by date string in target timezone)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const dailyGroups: { [key: string]: any[] } = {};
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  list.forEach((item: any) => {
    const dateObj = new Date((item.dt + timezoneOffset) * 1000);
    const dateKey = dateObj.toISOString().split('T')[0]; // YYYY-MM-DD
    
    if (!dailyGroups[dateKey]) {
      dailyGroups[dateKey] = [];
    }
    dailyGroups[dateKey].push(item);
  });

  const forecastDays: ForecastDay[] = [];

  // Loop through daily groups, calculate average/min/max
  Object.entries(dailyGroups).forEach(([dateKey, items], index) => {
    // Ignore today's date if it contains less than 2 items (since it's already mostly past)
    // but keep it if it's the only day we have. We generally want 5 full days ahead.
    if (index === 0 && items.length < 3) return;
    if (forecastDays.length >= 5) return; // Keep exactly 5 days

    let tempMax = -999;
    let tempMin = 999;
    let totalHumidity = 0;
    const weatherConditionsCount: { [key: string]: { count: number; condition: typeof items[0]['weather'][0] } } = {};

    items.forEach((item) => {
      if (item.main.temp_max > tempMax) tempMax = item.main.temp_max;
      if (item.main.temp_min < tempMin) tempMin = item.main.temp_min;
      totalHumidity += item.main.humidity;
      
      const condId = item.weather[0].id;
      if (!weatherConditionsCount[condId]) {
        weatherConditionsCount[condId] = { count: 0, condition: item.weather[0] };
      }
      weatherConditionsCount[condId].count++;
    });

    const avgHumidity = Math.round(totalHumidity / items.length);

    // Get the most frequent weather condition for the day
    let bestCondition = items[0].weather[0];
    let maxCount = 0;
    Object.values(weatherConditionsCount).forEach((val) => {
      if (val.count > maxCount) {
        maxCount = val.count;
        bestCondition = val.condition;
      }
    });

    const dateObj = new Date((items[0].dt + timezoneOffset) * 1000);
    
    // Format full date name (e.g. "Monday, Jul 16")
    const dateOptions: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    };
    const dayOptions: Intl.DateTimeFormatOptions = {
      weekday: 'short',
      timeZone: 'UTC',
    };

    const dateStr = new Intl.DateTimeFormat('en-US', dateOptions).format(dateObj);
    const dayStr = new Intl.DateTimeFormat('en-US', dayOptions).format(dateObj);

    // Group-specific hourly forecast for the visual chart details if needed
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const dayHourly: HourlyForecast[] = items.map((item: any) => {
      const hrDate = new Date((item.dt + timezoneOffset) * 1000);
      const timeStr = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZone: 'UTC',
      }).format(hrDate);

      return {
        time: timeStr,
        temp: item.main.temp,
        condition: {
          id: item.weather[0].id,
          main: item.weather[0].main,
          description: item.weather[0].description,
          icon: item.weather[0].icon,
        },
        dt: item.dt,
      };
    });

    forecastDays.push({
      date: dateStr,
      dayName: dayStr,
      tempMax,
      tempMin,
      humidity: avgHumidity,
      condition: {
        id: bestCondition.id,
        main: bestCondition.main,
        description: bestCondition.description,
        icon: bestCondition.icon,
      },
      hourly: dayHourly,
    });
  });

  // Fallback: If we couldn't get 5 days due to tz filters, take first 5 groups
  if (forecastDays.length < 5) {
    const backupDays: ForecastDay[] = [];
    Object.entries(dailyGroups).forEach(([_, items]) => {
      if (backupDays.length >= 5) return;
      
      let tempMax = -999;
      let tempMin = 999;
      items.forEach((item) => {
        if (item.main.temp_max > tempMax) tempMax = item.main.temp_max;
        if (item.main.temp_min < tempMin) tempMin = item.main.temp_min;
      });
      
      const dateObj = new Date((items[0].dt + timezoneOffset) * 1000);
      const dateStr = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(dateObj);
      const dayStr = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' }).format(dateObj);
      
      backupDays.push({
        date: dateStr,
        dayName: dayStr,
        tempMax,
        tempMin,
        humidity: items[0].main.humidity,
        condition: {
          id: items[0].weather[0].id,
          main: items[0].weather[0].main,
          description: items[0].weather[0].description,
          icon: items[0].weather[0].icon,
        },
        hourly: [],
      });
    });
    return { forecast: backupDays, hourly };
  }

  return { forecast: forecastDays, hourly };
};

// Weather API service methods
export const weatherApi = {
  // Get Current Weather and Forecast together
  getCurrentWeather: async (city: string): Promise<CurrentWeather> => {
    const { data } = await api.get('/weather', {
      params: { q: city },
    });
    return mapCurrentWeather(data);
  },

  getForecast: async (lat: number, lon: number): Promise<{ forecast: ForecastDay[]; hourly: HourlyForecast[] }> => {
    const { data } = await api.get('/forecast', {
      params: { lat, lon },
    });
    return processForecastData(data);
  },

  getAirQuality: async (lat: number, lon: number): Promise<AirQuality> => {
    const { data } = await api.get('/air_pollution', {
      params: { lat, lon },
    });
    
    const raw = data.list[0];
    return {
      aqi: raw.main.aqi,
      pm25: raw.components.pm2_5,
      pm10: raw.components.pm10,
      no2: raw.components.no2,
      o3: raw.components.o3,
      so2: raw.components.so2,
    };
  },

  getWeatherByCoords: async (lat: number, lon: number): Promise<CurrentWeather> => {
    const { data } = await api.get('/weather', {
      params: { lat, lon },
    });
    return mapCurrentWeather(data);
  },
};
