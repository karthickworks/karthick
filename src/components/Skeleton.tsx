import React from 'react';

export const Shimmer: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`skeleton-shimmer rounded-lg ${className}`} />
);

export const WeatherCardSkeleton: React.FC = () => {
  return (
    <div className="glass-panel p-6 md:p-8 flex flex-col justify-between h-[300px]">
      <div className="flex justify-between items-start">
        <div>
          <Shimmer className="h-8 w-48 mb-2" />
          <Shimmer className="h-4 w-24" />
        </div>
        <Shimmer className="h-10 w-10 rounded-full" />
      </div>
      <div className="flex items-center justify-between mt-4">
        <Shimmer className="h-20 w-32" />
        <Shimmer className="h-16 w-16" />
      </div>
      <div className="border-t border-slate-200/50 dark:border-slate-800/50 pt-4 mt-4">
        <div className="flex justify-between">
          <Shimmer className="h-4 w-20" />
          <Shimmer className="h-4 w-24" />
        </div>
      </div>
    </div>
  );
};

export const ForecastCardSkeleton: React.FC = () => {
  return (
    <div className="glass-panel p-6 flex flex-col justify-between h-[350px]">
      <Shimmer className="h-6 w-32 mb-6" />
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex justify-between items-center py-2 border-b border-slate-100/50 dark:border-slate-800/30 last:border-0">
            <Shimmer className="h-4 w-12" />
            <div className="flex items-center gap-2">
              <Shimmer className="h-8 w-8 rounded-full" />
              <Shimmer className="h-4 w-16" />
            </div>
            <Shimmer className="h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const HourlySkeleton: React.FC = () => {
  return (
    <div className="glass-panel p-6">
      <Shimmer className="h-6 w-40 mb-6" />
      <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex flex-col items-center justify-center p-4 min-w-[90px] glass-card space-y-3">
            <Shimmer className="h-4 w-12" />
            <Shimmer className="h-10 w-10 rounded-full" />
            <Shimmer className="h-5 w-8" />
          </div>
        ))}
      </div>
    </div>
  );
};

export const DetailsSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="glass-panel p-5 flex flex-col items-center justify-between h-[130px]">
          <Shimmer className="h-4 w-16 mb-2" />
          <Shimmer className="h-10 w-10 rounded-full" />
          <Shimmer className="h-5 w-14" />
          <Shimmer className="h-3 w-12 mt-1" />
        </div>
      ))}
    </div>
  );
};

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 w-full animate-pulse-subtle">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WeatherCardSkeleton />
        </div>
        <div>
          <ForecastCardSkeleton />
        </div>
      </div>
      <HourlySkeleton />
      <DetailsSkeleton />
    </div>
  );
};
