import React from 'react';
import { ThemeToggle } from './ThemeToggle';
import { UnitToggle } from './UnitToggle';
import { CloudSun } from 'lucide-react';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-slate-50/70 dark:bg-slate-950/65 backdrop-blur-lg border-b border-slate-200/40 dark:border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* App Branding */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2"
        >
          <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-md shadow-blue-500/10 text-white">
            <CloudSun className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight bg-clip-text bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 font-sans">
              Atmosphere
            </span>
            <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest text-blue-600 dark:text-indigo-400 block -mt-1 ml-0.5">
              Dashboard
            </span>
          </div>
        </motion.div>

        {/* Global Controls */}
        <motion.div 
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-4"
        >
          <UnitToggle />
          <ThemeToggle />
        </motion.div>
      </div>
    </header>
  );
};
export default Navbar;
