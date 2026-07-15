import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useWeatherStore } from '../store/weatherStore';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useWeatherStore();

  return (
    <motion.button
      aria-label="Toggle Theme"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="p-2.5 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-white/40 dark:border-slate-800/60 text-slate-700 dark:text-slate-300 hover:text-blue-500 hover:dark:text-indigo-400 transition-colors duration-250 shadow-sm outline-none focus:ring-2 focus:ring-blue-500/20"
    >
      <div className="relative w-5 h-5 flex items-center justify-center overflow-hidden">
        <motion.div
          key={theme}
          initial={{ y: -20, opacity: 0, rotate: 45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 20, opacity: 0, rotate: -45 }}
          transition={{ duration: 0.2 }}
          className="absolute"
        >
          {theme === 'light' ? (
            <Sun className="w-5 h-5 fill-amber-500 text-amber-500" />
          ) : (
            <Moon className="w-5 h-5 fill-indigo-400 text-indigo-400" />
          )}
        </motion.div>
      </div>
    </motion.button>
  );
};
