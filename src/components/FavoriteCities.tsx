import React from 'react';
import { Star, X } from 'lucide-react';
import { useWeatherStore } from '../store/weatherStore';
import { SearchHistoryItem } from '../types/weather';
import { motion, AnimatePresence } from 'framer-motion';

interface FavoriteCitiesProps {
  onSearch: (city: string) => void;
}

export const FavoriteCities: React.FC<FavoriteCitiesProps> = ({ onSearch }) => {
  const { favorites, removeFavorite } = useWeatherStore();

  if (favorites.length === 0) return null;

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 animate-pulse" />
        <span>Favorites</span>
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {favorites.map((item: SearchHistoryItem) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center bg-white/50 dark:bg-slate-900/40 border border-white/30 dark:border-slate-800/40 rounded-xl shadow-sm pl-3 pr-1.5 py-1.5 hover:bg-white/80 dark:hover:bg-slate-900/70 transition-all duration-200"
            >
              <button
                onClick={() => onSearch(item.city)}
                className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 hover:dark:text-indigo-400 transition-colors mr-2 flex items-center gap-1"
              >
                <span>{item.city}</span>
                <span className="text-xs opacity-50 font-normal">{item.country}</span>
              </button>
              <button
                onClick={() => removeFavorite(item.id)}
                aria-label={`Remove ${item.city} from favorites`}
                className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 dark:hover:bg-rose-500/20 transition-all duration-200"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
