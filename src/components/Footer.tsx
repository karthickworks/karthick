import React from 'react';
import { CloudSun, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-50/50 dark:bg-slate-950/40 border-t border-slate-200/30 dark:border-slate-800/30 mt-auto py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo and Copy */}
        <div className="flex items-center gap-2">
          <CloudSun className="w-5 h-5 text-slate-400 dark:text-slate-500" />
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            Atmosphere © {new Date().getFullYear()}
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-600">
            • Weather Intelligence
          </span>
        </div>

        {/* Info & Tech Stack */}
        <div className="flex items-center gap-6 text-xs text-slate-400 dark:text-slate-500">
          <span>Powered by OpenWeather API</span>
          <span className="hidden md:inline">•</span>
          <span>Built with React + Vite + TS + Tailwind</span>
          
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository"
            className="text-slate-400 dark:text-slate-500 hover:text-blue-500 hover:dark:text-indigo-400 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
