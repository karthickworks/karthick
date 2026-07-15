import React from 'react';
import { motion } from 'framer-motion';
import { useWeatherStore } from '../store/weatherStore';
import { formatTemp, getWeatherIcon } from '../utils/helpers';
import { CalendarDays, Droplets } from 'lucide-react';

export const ForecastCard: React.FC = () => {
  const { forecast, unit } = useWeatherStore();

  if (!forecast) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="glass-panel p-6 flex flex-col justify-between h-full relative overflow-hidden"
    >
      <div className="flex items-center gap-2 mb-6">
        <CalendarDays className="w-5 h-5 text-blue-600 dark:text-indigo-400" />
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 font-sans">
          5-Day Forecast
        </h3>
      </div>

      <div className="flex flex-col justify-between flex-grow space-y-4">
        {forecast.map((day, idx) => {
          const IconComponent = getWeatherIcon(day.condition.icon);

          return (
            <div
              key={day.date}
              className="flex justify-between items-center py-2.5 border-b border-slate-200/30 dark:border-slate-800/20 last:border-0"
            >
              {/* Day Name */}
              <div className="w-24">
                <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                  {idx === 0 ? 'Tomorrow' : day.dayName}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                  {day.date.split(',')[1]}
                </p>
              </div>

              {/* Weather Condition Icon */}
              <div className="flex items-center gap-2 flex-grow justify-start pl-4">
                <span className="text-2xl text-blue-500 dark:text-indigo-400">
                  <IconComponent />
                </span>
                <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 capitalize truncate max-w-[80px]">
                  {day.condition.main}
                </span>
              </div>

              {/* Humidity */}
              <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500 text-xs w-16 justify-end mr-4">
                <Droplets className="w-3.5 h-3.5 text-blue-400" />
                <span>{day.humidity}%</span>
              </div>

              {/* Temperatures */}
              <div className="text-right w-20">
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                  {formatTemp(day.tempMax, unit)}
                </span>
                <span className="text-slate-400 dark:text-slate-500 text-xs ml-2">
                  {formatTemp(day.tempMin, unit)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
export default ForecastCard;
