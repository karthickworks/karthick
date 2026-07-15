import { 
  WiDaySunny, WiNightClear, WiDayCloudy, WiNightCloudy, 
  WiCloud, WiCloudy, WiRain, WiDayRain, WiNightRain, 
  WiThunderstorm, WiSnow, WiDust, WiWindy 
} from 'react-icons/wi';
import { IconType } from 'react-icons';

// Converts Celsius to Fahrenheit
export const cToF = (c: number): number => Math.round((c * 9) / 5 + 32);

// Formats temperature based on unit
export const formatTemp = (celsius: number, unit: 'C' | 'F'): string => {
  const value = unit === 'C' ? Math.round(celsius) : cToF(celsius);
  return `${value}°${unit}`;
};

// Formats time from UNIX timestamp and timezone offset in seconds
export const formatLocalTime = (
  timestamp: number,
  timezoneOffset: number = 0,
  format: 'time' | 'date' | 'day' | 'full' = 'time'
): string => {
  // Convert UTC timestamp to local timestamp using offset
  // Javascript Date object works in the local browser timezone,
  // so we calculate the target timezone time by applying the offset.
  const date = new Date((timestamp + timezoneOffset) * 1000);
  
  // Note: Date.prototype.toUTCString() or Intl.DateTimeFormat can be used,
  // but to get true local representation based on timezone offset:
  const options: Intl.DateTimeFormatOptions = {};
  
  if (format === 'time') {
    options.hour = 'numeric';
    options.minute = '2-digit';
    options.hour12 = true;
    options.timeZone = 'UTC';
  } else if (format === 'date') {
    options.month = 'short';
    options.day = 'numeric';
    options.timeZone = 'UTC';
  } else if (format === 'day') {
    options.weekday = 'short';
    options.timeZone = 'UTC';
  } else {
    options.weekday = 'long';
    options.month = 'short';
    options.day = 'numeric';
    options.hour = 'numeric';
    options.minute = '2-digit';
    options.hour12 = true;
    options.timeZone = 'UTC';
  }
  
  try {
    return new Intl.DateTimeFormat('en-US', options).format(date);
  } catch (e) {
    console.error("Format error: ", e);
    return '';
  }
};

// Map OpenWeather icon code to React Weather Icons
export const getWeatherIcon = (iconCode: string): IconType => {
  const code = iconCode.replace(/[dn]/, ''); // remove day/night modifier for general mapping
  const isNight = iconCode.endsWith('n');

  switch (code) {
    case '01': // Clear sky
      return isNight ? WiNightClear : WiDaySunny;
    case '02': // Few clouds
      return isNight ? WiNightCloudy : WiDayCloudy;
    case '03': // Scattered clouds
      return WiCloud;
    case '04': // Broken/Overcast clouds
      return WiCloudy;
    case '09': // Shower rain
      return WiRain;
    case '10': // Rain
      return isNight ? WiNightRain : WiDayRain;
    case '11': // Thunderstorm
      return WiThunderstorm;
    case '13': // Snow
      return WiSnow;
    case '50': // Mist/Fog/Haze
      return WiDust;
    default:
      return WiWindy;
  }
};

// Map Wind Direction degrees to compass direction
export const getWindDirection = (deg: number): string => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(deg / 22.5) % 16;
  return directions[index];
};

// Map AQI number to qualitative rating and styling colors
export const getAQIDetails = (aqi: number) => {
  switch (aqi) {
    case 1:
      return { label: 'Good', color: 'text-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/20Border-emerald-500/20', description: 'Air quality is satisfactory, and air pollution poses little or no risk.' };
    case 2:
      return { label: 'Fair', color: 'text-yellow-500 bg-yellow-500/10 dark:bg-yellow-500/20Border-yellow-500/20', description: 'Air quality is acceptable; however, some pollutants may pose a moderate health concern.' };
    case 3:
      return { label: 'Moderate', color: 'text-orange-500 bg-orange-500/10 dark:bg-orange-500/20Border-orange-500/20', description: 'Members of sensitive groups may experience health effects.' };
    case 4:
      return { label: 'Poor', color: 'text-rose-500 bg-rose-500/10 dark:bg-rose-500/20Border-rose-500/20', description: 'Everyone may begin to experience health effects; sensitive groups may experience more serious effects.' };
    case 5:
      return { label: 'Very Poor', color: 'text-purple-500 bg-purple-500/10 dark:bg-purple-500/20Border-purple-500/20', description: 'Health warnings of emergency conditions. The entire population is more likely to be affected.' };
    default:
      return { label: 'Unknown', color: 'text-slate-500 bg-slate-500/10 dark:bg-slate-500/20Border-slate-500/20', description: 'No air quality data available.' };
  }
};

// Convert wind speed (m/s) to km/h or mph
export const formatWindSpeed = (speedMs: number, unit: 'C' | 'F'): string => {
  if (unit === 'C') {
    const kmh = Math.round(speedMs * 3.6);
    return `${kmh} km/h`;
  } else {
    const mph = Math.round(speedMs * 2.237);
    return `${mph} mph`;
  }
};

// Convert visibility in meters to km or miles
export const formatVisibility = (meters: number, unit: 'C' | 'F'): string => {
  if (unit === 'C') {
    const km = (meters / 1000).toFixed(1);
    return `${km} km`;
  } else {
    const miles = (meters / 1609.34).toFixed(1);
    return `${miles} mi`;
  }
};
