import React from 'react';
import { motion } from 'framer-motion';
import { DEFAULT_CITIES } from '../utils/constants';
import { CloudSun, Search, Compass, MapPin } from 'lucide-react';

interface EmptyStateProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onSearch, isLoading }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto text-center space-y-10 py-12 md:py-20 px-4"
    >
      {/* Animated Hero Illustration */}
      <div className="relative inline-flex items-center justify-center">
        {/* Soft Glowing Gradient Background */}
        <div className="absolute w-48 h-48 bg-gradient-to-tr from-blue-500/25 to-indigo-500/20 dark:from-blue-600/10 dark:to-indigo-500/10 rounded-full blur-3xl" />
        
        <motion.div
          animate={{ 
            y: [0, -8, 0],
            rotate: [0, 2, -2, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="relative p-6 bg-white/70 dark:bg-slate-900/60 border border-white/50 dark:border-slate-800/50 rounded-full shadow-lg backdrop-blur-md"
        >
          <CloudSun className="w-24 h-24 text-blue-600 dark:text-indigo-400 drop-shadow-md" />
        </motion.div>
      </div>

      {/* Main Message */}
      <div className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-sans">
          Atmosphere Weather Intelligence
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
          Search for a city to explore real-time weather analytics, solar cycles, air quality data, and 5-day predictive forecasts.
        </p>
      </div>

      {/* Suggestions Section */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          <Compass className="w-4 h-4 animate-spin-slow" />
          <span>Popular Search Suggestions</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 max-w-2xl mx-auto">
          {DEFAULT_CITIES.map((city, idx) => (
            <motion.button
              key={city.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              disabled={isLoading}
              onClick={() => onSearch(city.name)}
              className="flex flex-col items-center justify-center p-4 bg-white/50 dark:bg-slate-900/40 border border-white/30 dark:border-slate-800/30 rounded-2xl shadow-sm hover:shadow-md hover:bg-white/90 dark:hover:bg-slate-900/80 transition-all duration-200"
            >
              <div className="p-2 bg-blue-500/10 dark:bg-indigo-500/10 rounded-xl text-blue-600 dark:text-indigo-400 mb-2">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {city.name}
              </span>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
                {city.country}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
export default EmptyState;
