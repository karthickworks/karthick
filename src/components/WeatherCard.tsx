import React from 'react';
import { Star, Calendar, MapPin, ArrowUp, ArrowDown } from 'lucide-react';
import { useWeatherStore } from '../store/weatherStore';
import { formatLocalTime, formatTemp, getWeatherIcon } from '../utils/helpers';
import { motion } from 'framer-motion';

export const WeatherCard: React.FC = () => {
  const { currentWeather, unit, favorites, addFavorite, removeFavorite } = useWeatherStore();

  if (!currentWeather) return null;

  const {
    city,
    country,
    temp,
    tempMin,
    tempMax,
    condition,
    dt,
    timezone,
    lat,
    lon,
  } = currentWeather;

  const isFavorite = favorites.some(
    (f) => f.city.toLowerCase() === city.toLowerCase()
  );

  const toggleFavorite = () => {
    if (isFavorite) {
      const favItem = favorites.find((f) => f.city.toLowerCase() === city.toLowerCase());
      if (favItem) removeFavorite(favItem.id);
    } else {
      addFavorite({
        id: `${lat}-${lon}-${Date.now()}`,
        city,
        country,
        lat,
        lon,
        timestamp: Date.now(),
      });
    }
  };

  const IconComponent = getWeatherIcon(condition.icon);
  const formattedDate = formatLocalTime(dt, timezone, 'full');

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-panel p-6 md:p-8 flex flex-col justify-between relative overflow-hidden h-full group"
    >
      {/* Dynamic Background Glow based on condition */}
      <div className="absolute -right-24 -top-24 w-64 h-64 bg-blue-500/10 dark:bg-indigo-500/10 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-700" />
      
      <div className="relative flex justify-between items-start">
        {/* City and Date */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600 dark:text-indigo-400" />
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100 font-sans">
              {city}
            </h2>
            <span className="text-sm px-2 py-0.5 bg-slate-200/50 dark:bg-slate-800/60 rounded-md font-medium text-slate-600 dark:text-slate-400">
              {country}
            </span>
          </div>
          
          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* Favorite Pinned Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          className={`p-2.5 rounded-xl border transition-all duration-200 shadow-sm ${
            isFavorite
              ? 'bg-amber-400/10 border-amber-400/20 text-amber-500 dark:bg-amber-500/15 dark:border-amber-500/25'
              : 'bg-white/50 dark:bg-slate-900/50 border-white/40 dark:border-slate-800/50 text-slate-400 dark:text-slate-500 hover:text-amber-500 hover:border-amber-400/30'
          }`}
        >
          <Star className={`w-5 h-5 ${isFavorite ? 'fill-amber-500 text-amber-500' : ''}`} />
        </motion.button>
      </div>

      {/* Main Temperature and Icon */}
      <div className="relative flex items-center justify-between my-6 md:my-8">
        <div className="space-y-1">
          <div className="text-6xl md:text-7xl font-extrabold tracking-tight text-slate-800 dark:text-slate-500 bg-clip-text bg-gradient-to-br from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 font-sans">
            {formatTemp(temp, unit)}
          </div>
          <div className="text-lg font-medium text-slate-600 dark:text-slate-300 capitalize">
            {condition.description}
          </div>
        </div>

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="text-8xl md:text-9xl text-blue-600 dark:text-indigo-400 drop-shadow-xl"
        >
          <IconComponent />
        </motion.div>
      </div>

      {/* Footer Info: Min/Max/Feels Like */}
      <div className="relative border-t border-slate-200/50 dark:border-slate-800/40 pt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-4">
          <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm">
            <ArrowUp className="w-4 h-4 text-rose-500" />
            <span>High: <strong className="font-semibold text-slate-700 dark:text-slate-200">{formatTemp(tempMax, unit)}</strong></span>
          </div>
          <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm">
            <ArrowDown className="w-4 h-4 text-blue-500" />
            <span>Low: <strong className="font-semibold text-slate-700 dark:text-slate-200">{formatTemp(tempMin, unit)}</strong></span>
          </div>
        </div>

        <div className="text-sm text-slate-500 dark:text-slate-400">
          Feels like <strong className="font-semibold text-slate-700 dark:text-slate-200">{formatTemp(currentWeather.feelsLike, unit)}</strong>
        </div>
      </div>
    </motion.div>
  );
};
export default WeatherCard;
