import { Droplets, Wind, Thermometer } from 'lucide-react';
import type { WeatherData } from '../types/weather';
import { weatherService } from '../services/weatherService';

interface WeatherCardProps {
  weather: WeatherData;
  unit: 'metric' | 'imperial';
}

export function WeatherCard({ weather, unit }: WeatherCardProps) {
  const unitSymbol = unit === 'metric' ? '°C' : '°F';
  const windUnit = unit === 'metric' ? 'm/s' : 'mph';

  return (
    <div className="bg-gradient-to-br from-white/95 to-white/80 dark:from-gray-800/95 dark:to-gray-800/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20 dark:border-gray-700/50">
      <div className="flex flex-col items-center text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
          {weather.city}
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {weather.country}
        </p>
      </div>

      <div className="flex flex-col items-center mb-8">
        <img
          src={weatherService.getWeatherIconUrl(weather.icon)}
          alt={weather.description}
          className="w-32 h-32 md:w-40 md:h-40"
        />
        <div className="text-7xl md:text-8xl font-bold text-gray-900 dark:text-white mb-2">
          {weather.temperature}{unitSymbol}
        </div>
        <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 capitalize">
          {weather.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/60 dark:bg-gray-900/40 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-2">
            <Thermometer className="text-orange-500" size={24} />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Feels Like
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {weather.feelsLike}{unitSymbol}
          </p>
        </div>

        <div className="bg-white/60 dark:bg-gray-900/40 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-2">
            <Droplets className="text-blue-500" size={24} />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Humidity
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {weather.humidity}%
          </p>
        </div>

        <div className="bg-white/60 dark:bg-gray-900/40 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-2">
            <Wind className="text-teal-500" size={24} />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Wind Speed
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {weather.windSpeed} {windUnit}
          </p>
        </div>
      </div>
    </div>
  );
}
