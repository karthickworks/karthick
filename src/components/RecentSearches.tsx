import React from 'react';
import { History, X } from 'lucide-react';
import { useWeatherStore } from '../store/weatherStore';
import { SearchHistoryItem } from '../types/weather';
import { motion } from 'framer-motion';

interface RecentSearchesProps {
  onSearch: (city: string) => void;
}

export const RecentSearches: React.FC<RecentSearchesProps> = ({ onSearch }) => {
  const { recentSearches, clearRecentSearches } = useWeatherStore();

  if (recentSearches.length === 0) return null;

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          <History className="w-3.5 h-3.5" />
          <span>Recent Searches</span>
        </div>
        <button
          onClick={clearRecentSearches}
          className="text-xs text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-400 transition-colors duration-150"
        >
          Clear
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {recentSearches.map((item: SearchHistoryItem) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.02, y: -0.5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSearch(item.city)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white/40 dark:bg-slate-900/30 border border-white/20 dark:border-slate-800/40 rounded-xl hover:bg-white/70 dark:hover:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:dark:text-indigo-400 transition-all duration-200 shadow-sm"
          >
            <span>{item.city}</span>
            <span className="text-xs opacity-50">{item.country}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
