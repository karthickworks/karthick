import React, { useMemo } from 'react';
import { useWeatherStore } from '../store/weatherStore';

export const AnimatedBackground: React.FC = () => {
  const { currentWeather, theme } = useWeatherStore();

  const isDark = theme === 'dark';

  const gradientClass = useMemo(() => {
    if (!currentWeather) {
      return isDark 
        ? 'from-slate-950 via-slate-900 to-indigo-950/20' 
        : 'from-slate-100 via-slate-50 to-blue-100/30';
    }

    const code = currentWeather.condition.icon.replace(/[dn]/, ''); // Clear day/night details

    switch (code) {
      case '01': // Clear
        return isDark
          ? 'from-slate-950 via-indigo-950 to-slate-900'
          : 'from-blue-50 via-indigo-50/30 to-amber-50/25';
      case '02': // Few clouds
      case '03': // Scattered clouds
        return isDark
          ? 'from-slate-950 via-slate-900 to-indigo-900/10'
          : 'from-blue-50 via-slate-100 to-indigo-50/20';
      case '04': // Overcast
        return isDark
          ? 'from-slate-950 via-slate-900 to-zinc-900'
          : 'from-slate-100 via-zinc-100 to-slate-200/40';
      case '09': // Shower Rain
      case '10': // Rain
        return isDark
          ? 'from-slate-950 via-slate-900 to-cyan-950/20'
          : 'from-slate-100 via-cyan-50 to-blue-100/40';
      case '11': // Thunderstorm
        return isDark
          ? 'from-slate-950 via-purple-950/20 to-slate-900'
          : 'from-slate-200 via-purple-100/25 to-slate-300';
      case '13': // Snow
        return isDark
          ? 'from-slate-950 via-slate-900 to-blue-900/10'
          : 'from-slate-50 via-sky-50 to-slate-100';
      case '50': // Mist/Haze
        return isDark
          ? 'from-slate-950 via-zinc-900 to-slate-900'
          : 'from-zinc-100 via-slate-50 to-zinc-200/30';
      default:
        return isDark
          ? 'from-slate-950 via-slate-900 to-indigo-950/20'
          : 'from-slate-50 via-slate-100 to-blue-50';
    }
  }, [currentWeather, isDark]);

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      {/* Dynamic Gradient Mesh */}
      <div className={`absolute inset-0 bg-gradient-to-tr ${gradientClass} transition-colors duration-1000`} />
      
      {/* Decorative Blur Spheres for Glassmorphism depth */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-400/5 dark:bg-blue-600/5 rounded-full blur-[120px] animate-pulse-subtle" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-400/5 dark:bg-indigo-600/5 rounded-full blur-[120px] animate-pulse-subtle" style={{ animationDelay: '1s' }} />
    </div>
  );
};
export default AnimatedBackground;
