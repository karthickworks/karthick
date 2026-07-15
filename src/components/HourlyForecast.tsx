import React from 'react';
import { motion } from 'framer-motion';
import { useWeatherStore } from '../store/weatherStore';
import { formatTemp, getWeatherIcon } from '../utils/helpers';
import { Clock } from 'lucide-react';

export const HourlyForecast: React.FC = () => {
  const { hourlyForecast, unit } = useWeatherStore();

  if (!hourlyForecast) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="glass-panel p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-5 h-5 text-blue-600 dark:text-indigo-400" />
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 font-sans">
          Hourly Forecast
        </h3>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-3 pt-1 custom-scrollbar -mx-2 px-2">
        {hourlyForecast.map((item, idx) => {
          const IconComponent = getWeatherIcon(item.condition.icon);
          const isNow = idx === 0;

          return (
            <motion.div
              key={item.dt}
              whileHover={{ y: -3, scale: 1.02 }}
              className={`flex flex-col items-center justify-between p-4 min-w-[95px] h-[140px] rounded-2xl shadow-sm border transition-all duration-200 ${
                isNow
                  ? 'bg-gradient-to-b from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/20 border-blue-500/30 dark:border-indigo-500/40 shadow-blue-500/5'
                  : 'bg-white/40 dark:bg-slate-900/30 border-white/20 dark:border-slate-800/30'
              }`}
            >
              {/* Time */}
              <span className={`text-xs font-semibold ${isNow ? 'text-blue-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'}`}>
                {isNow ? 'Now' : item.time}
              </span>

              {/* Icon */}
              <span className="text-3xl my-2 text-blue-500 dark:text-indigo-400 drop-shadow-sm">
                <IconComponent />
              </span>

              {/* Temperature */}
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {formatTemp(item.temp, unit)}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
export default HourlyForecast;
