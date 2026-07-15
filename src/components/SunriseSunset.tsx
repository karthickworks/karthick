import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useWeatherStore } from '../store/weatherStore';
import { formatLocalTime } from '../utils/helpers';
import { Sunrise, Sunset, Sun } from 'lucide-react';

export const SunriseSunset: React.FC = () => {
  const { currentWeather } = useWeatherStore();

  if (!currentWeather) return null;

  const { sunrise, sunset, dt, timezone } = currentWeather;

  const times = useMemo(() => {
    return {
      sunriseStr: formatLocalTime(sunrise, timezone, 'time'),
      sunsetStr: formatLocalTime(sunset, timezone, 'time'),
    };
  }, [sunrise, sunset, timezone]);

  // Calculate sun position percentage along the arc
  const sunProgress = useMemo(() => {
    if (dt < sunrise) return 0;
    if (dt > sunset) return 1;
    const totalDaylight = sunset - sunrise;
    const elapsed = dt - sunrise;
    return elapsed / totalDaylight;
  }, [sunrise, sunset, dt]);

  // Calculate exact coordinates along a semi-circle path for SVG placement
  // Angle goes from 180 degrees (sunrise, left) to 0 degrees (sunset, right)
  const sunPosition = useMemo(() => {
    const angleRad = Math.PI - (sunProgress * Math.PI); // in radians
    const radius = 50; // radius of SVG circle
    const cx = 60; // center X
    const cy = 60; // center Y
    
    const x = cx + radius * Math.cos(angleRad);
    const y = cy - radius * Math.sin(angleRad);
    
    return { x, y };
  }, [sunProgress]);

  const dayLengthStr = useMemo(() => {
    const totalSecs = sunset - sunrise;
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    return `${hrs}h ${mins}m of daylight`;
  }, [sunrise, sunset]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="glass-panel p-6 flex flex-col justify-between h-full relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-sans uppercase tracking-wider">
          Sunrise & Sunset
        </h3>
        <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
          {dayLengthStr}
        </span>
      </div>

      {/* Solar Arc Visualization */}
      <div className="relative flex justify-center items-center py-4">
        <svg viewBox="0 0 120 70" className="w-full max-w-[240px] overflow-visible">
          {/* Dasharray Arc representing solar path */}
          <path
            d="M 10 60 A 50 50 0 0 1 110 60"
            fill="none"
            stroke="url(#arcGradient)"
            strokeWidth="2"
            strokeDasharray="4 3"
            className="opacity-40 dark:opacity-30"
          />
          {/* Active daylight path */}
          <path
            d="M 10 60 A 50 50 0 0 1 110 60"
            fill="none"
            stroke="url(#activeGradient)"
            strokeWidth="2"
            strokeDasharray="314" // approx circumference
            strokeDashoffset={314 - (314 * sunProgress)}
            className="transition-all duration-500"
          />

          <defs>
            <linearGradient id="arcGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
            <linearGradient id="activeGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>

          {/* Sun Element */}
          <circle
            cx={sunPosition.x}
            cy={sunPosition.y}
            r="4.5"
            fill="#f59e0b"
            className="filter drop-shadow-[0_0_3px_rgba(245,158,11,0.8)] animate-pulse"
          />
        </svg>

        {/* Horizon baseline */}
        <div className="absolute bottom-4 left-4 right-4 h-[1px] bg-slate-200 dark:bg-slate-800" />
      </div>

      {/* Solar stats list */}
      <div className="flex justify-between items-center text-xs mt-2 border-t border-slate-200/20 dark:border-slate-800/20 pt-3">
        <div className="flex items-center gap-2">
          <Sunrise className="w-5 h-5 text-amber-500" />
          <div>
            <p className="text-slate-400 dark:text-slate-500">Sunrise</p>
            <p className="font-bold text-slate-700 dark:text-slate-200">{times.sunriseStr}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-right">
          <div>
            <p className="text-slate-400 dark:text-slate-500">Sunset</p>
            <p className="font-bold text-slate-700 dark:text-slate-200">{times.sunsetStr}</p>
          </div>
          <Sunset className="w-5 h-5 text-orange-500" />
        </div>
      </div>
    </motion.div>
  );
};
export default SunriseSunset;
