import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';
import { motion } from 'framer-motion';
import { useWeatherStore } from '../store/weatherStore';
import { cToF } from '../utils/helpers';
import { TrendingUp } from 'lucide-react';

export const WeatherChart: React.FC = () => {
  const { hourlyForecast, unit, theme } = useWeatherStore();

  if (!hourlyForecast || hourlyForecast.length === 0) return null;

  // Format data for Recharts
  const data = hourlyForecast.slice(0, 8).map((item) => ({
    time: item.time,
    temp: unit === 'C' ? Math.round(item.temp) : Math.round(cToF(item.temp)),
  }));

  const isDark = theme === 'dark';
  const strokeColor = isDark ? '#6366f1' : '#2563eb'; // Indigo vs Blue
  const fillColor = isDark ? '#4f46e5' : '#3b82f6';
  const gridColor = isDark ? 'rgba(51, 65, 85, 0.2)' : 'rgba(226, 232, 240, 0.6)';

  // Custom Tooltip component for premium styling
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-md border border-slate-700/50 p-2.5 rounded-xl shadow-lg text-xs font-semibold text-white">
          <p className="opacity-70 mb-0.5">{payload[0].payload.time}</p>
          <p className="text-sm font-bold text-blue-400 dark:text-indigo-400">
            {payload[0].value}°{unit}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25 }}
      className="glass-panel p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-blue-600 dark:text-indigo-400" />
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 font-sans">
          Temperature Trend
        </h3>
      </div>

      <div className="w-full h-[200px] text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={fillColor} stopOpacity={0.25}/>
                <stop offset="95%" stopColor={fillColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis 
              dataKey="time" 
              stroke={isDark ? '#64748b' : '#94a3b8'} 
              tickLine={false} 
              axisLine={false} 
              dy={10}
            />
            <YAxis 
              stroke={isDark ? '#64748b' : '#94a3b8'} 
              tickLine={false} 
              axisLine={false} 
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="temp" 
              stroke={strokeColor} 
              strokeWidth={2.5} 
              fillOpacity={1} 
              fill="url(#colorTemp)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
export default WeatherChart;
