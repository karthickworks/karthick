import React from 'react';
import { motion } from 'framer-motion';
import { useWeatherStore } from '../store/weatherStore';

export const UnitToggle: React.FC = () => {
  const { unit, toggleUnit } = useWeatherStore();

  return (
    <div className="flex bg-white/60 dark:bg-slate-900/60 p-1 border border-white/40 dark:border-slate-800/60 rounded-xl shadow-sm">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => unit === 'F' && toggleUnit()}
        className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all duration-200 ${
          unit === 'C'
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
        }`}
      >
        °C
      </motion.button>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => unit === 'C' && toggleUnit()}
        className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all duration-200 ${
          unit === 'F'
            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
        }`}
      >
        °F
      </motion.button>
    </div>
  );
};
