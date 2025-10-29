import type { ForecastDay } from '../types/weather';
import { weatherService } from '../services/weatherService';

interface ForecastProps {
  forecast: ForecastDay[];
  unit: 'metric' | 'imperial';
}

export function Forecast({ forecast, unit }: ForecastProps) {
  const unitSymbol = unit === 'metric' ? '°C' : '°F';

  return (
    <div className="bg-gradient-to-br from-white/95 to-white/80 dark:from-gray-800/95 dark:to-gray-800/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/20 dark:border-gray-700/50">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        5-Day Forecast
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="bg-white/60 dark:bg-gray-900/40 rounded-2xl p-6 backdrop-blur-sm text-center hover:scale-105 transition-transform"
          >
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
              {day.date}
            </p>
            <img
              src={weatherService.getWeatherIconUrl(day.icon)}
              alt={day.description}
              className="w-16 h-16 mx-auto mb-3"
            />
            <p className="text-xs text-gray-600 dark:text-gray-400 capitalize mb-3">
              {day.description}
            </p>
            <div className="flex justify-center gap-2 text-sm">
              <span className="font-bold text-gray-900 dark:text-white">
                {day.tempMax}{unitSymbol}
              </span>
              <span className="text-gray-500 dark:text-gray-400">
                {day.tempMin}{unitSymbol}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
