import React from 'react';
import { motion } from 'framer-motion';
import { useWeatherStore } from '../store/weatherStore';
import { 
  formatWindSpeed, 
  formatVisibility, 
  getWindDirection, 
  getAQIDetails 
} from '../utils/helpers';
import { 
  Droplets, Compass, Eye, Gauge, Cloud, ShieldAlert, Wind 
} from 'lucide-react';

export const WeatherDetails: React.FC = () => {
  const { currentWeather, airQuality, unit } = useWeatherStore();

  if (!currentWeather) return null;

  const { humidity, pressure, visibility, windSpeed, windDeg, clouds } = currentWeather;

  // Get Air Quality Details
  const aqiInfo = airQuality ? getAQIDetails(airQuality.aqi) : null;

  // Quantitative description helpers
  const getHumidityDesc = (h: number) => {
    if (h < 30) return 'Dry air';
    if (h <= 60) return 'Comfortable';
    return 'Humid air';
  };

  const getVisibilityDesc = (v: number) => {
    if (v >= 10000) return 'Excellent';
    if (v >= 5000) return 'Good';
    return 'Poor visibility';
  };

  const getPressureDesc = (p: number) => {
    if (p < 1009) return 'Low pressure';
    if (p <= 1020) return 'Normal';
    return 'High pressure';
  };

  const detailItems = [
    {
      title: 'Wind Speed',
      value: formatWindSpeed(windSpeed, unit),
      subtext: `${getWindDirection(windDeg)} direction`,
      icon: <Wind className="w-6 h-6 text-blue-500 dark:text-indigo-400" />,
      delay: 0.1,
    },
    {
      title: 'Humidity',
      value: `${humidity}%`,
      subtext: getHumidityDesc(humidity),
      icon: <Droplets className="w-6 h-6 text-sky-500 dark:text-sky-400" />,
      delay: 0.15,
    },
    {
      title: 'Visibility',
      value: formatVisibility(visibility, unit),
      subtext: getVisibilityDesc(visibility),
      icon: <Eye className="w-6 h-6 text-teal-500 dark:text-teal-400" />,
      delay: 0.2,
    },
    {
      title: 'Air Pressure',
      value: `${pressure} hPa`,
      subtext: getPressureDesc(pressure),
      icon: <Gauge className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />,
      delay: 0.25,
    },
    {
      title: 'Cloudiness',
      value: `${clouds}%`,
      subtext: clouds > 50 ? 'Mostly cloudy' : 'Partly clear',
      icon: <Cloud className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />,
      delay: 0.3,
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 font-sans pl-1">
        Weather Conditions & Air Quality
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Air Quality Index Card (Takes 1 or 2 slots or stands out) */}
        {aqiInfo ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="glass-panel p-5 flex flex-col justify-between col-span-2 md:col-span-1 lg:col-span-2 h-[150px] relative overflow-hidden group border-l-4 border-l-blue-500 dark:border-l-indigo-500"
          >
            <div>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Air Quality
              </span>
              <h4 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">
                {aqiInfo.label}
              </h4>
            </div>
            
            <div className="flex items-center justify-between gap-2 mt-2">
              <span className={`text-xs px-2.5 py-1 rounded-lg font-bold ${aqiInfo.color}`}>
                AQI {airQuality?.aqi}/5
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-tight block max-w-[150px] sm:max-w-none text-right">
                {aqiInfo.description}
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="glass-panel p-5 flex flex-col justify-center items-center col-span-2 md:col-span-1 lg:col-span-2 h-[150px] text-center"
          >
            <ShieldAlert className="w-8 h-8 text-slate-400 mb-2" />
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Air Quality
            </span>
            <span className="text-xs text-slate-500 mt-1">
              Data unavailable
            </span>
          </motion.div>
        )}

        {/* Other Weather Metrics Cards */}
        {detailItems.map((item) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: item.delay }}
            className="glass-panel p-5 flex flex-col justify-between h-[150px] glass-panel-hover"
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {item.title}
              </span>
              <div className="p-1.5 bg-slate-100/55 dark:bg-slate-800/40 rounded-xl">
                {item.icon}
              </div>
            </div>

            <div className="mt-4">
              <h4 className="text-xl font-extrabold text-slate-800 dark:text-slate-100">
                {item.value}
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                {item.subtext}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
export default WeatherDetails;
