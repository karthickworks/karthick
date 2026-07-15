import React from 'react';
import { SearchBar } from '../components/SearchBar';
import { WeatherCard } from '../components/WeatherCard';
import { ForecastCard } from '../components/ForecastCard';
import { WeatherDetails } from '../components/WeatherDetails';
import { HourlyForecast } from '../components/HourlyForecast';
import { WeatherChart } from '../components/WeatherChart';
import { RecentSearches } from '../components/RecentSearches';
import { FavoriteCities } from '../components/FavoriteCities';
import { SunriseSunset } from '../components/SunriseSunset';
import { DashboardSkeleton } from '../components/Skeleton';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { useWeather } from '../hooks/useWeather';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const {
    city,
    weather,
    forecast,
    isLoading,
    error,
    searchCity,
    clearError,
  } = useWeather();

  const handleSearch = (searchedCity: string) => {
    searchCity(searchedCity);
  };

  const handleRetry = () => {
    if (city) {
      searchCity(city);
    } else {
      clearError();
    }
  };

  return (
    <div className="w-full space-y-6 flex flex-col flex-grow">
      {/* Top Search Panel */}
      <div className="max-w-3xl w-full mx-auto space-y-4">
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        
        {/* Helper chips for recent searches and favorites */}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-4 px-1">
          <RecentSearches onSearch={handleSearch} />
          <FavoriteCities onSearch={handleSearch} />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col justify-start">
        {isLoading ? (
          <DashboardSkeleton />
        ) : error ? (
          <div className="my-auto py-8">
            <ErrorState message={error} onRetry={handleRetry} />
          </div>
        ) : weather ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="space-y-6 w-full"
          >
            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left 2 Columns: Current Weather, Hourly list, and Trend Chart */}
              <div className="lg:col-span-2 space-y-6 flex flex-col">
                <div className="flex-grow">
                  <WeatherCard />
                </div>
                <HourlyForecast />
                <WeatherChart />
              </div>

              {/* Right 1 Column: Daily Forecast & Sunrise Sunset */}
              <div className="space-y-6 flex flex-col">
                <div className="flex-grow">
                  <ForecastCard />
                </div>
                <SunriseSunset />
              </div>
            </div>

            {/* Bottom details grid */}
            <WeatherDetails />
          </motion.div>
        ) : (
          <div className="my-auto py-4">
            <EmptyState onSearch={handleSearch} isLoading={isLoading} />
          </div>
        )}
      </div>
    </div>
  );
};
export default Home;
