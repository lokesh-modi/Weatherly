import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { Forecast } from './components/Forecast';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useTheme } from './hooks/useTheme';
import { useGeolocation } from './hooks/useGeolocation';
import { weatherService } from './services/weatherService';
import { recentSearchesService } from './services/recentSearchesService';
import type { WeatherData, ForecastDay } from './types/weather';
import { Heart } from 'lucide-react';


function App() {
  const { isDark, toggleTheme } = useTheme();
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [recentSearches, setRecentSearches] = useState<Array<{ city: string; country: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const geolocation = useGeolocation();

  useEffect(() => {
    loadRecentSearches();
  }, []);

  useEffect(() => {
    if (!geolocation.loading && geolocation.latitude && geolocation.longitude && !weather) {
      loadWeatherByCoords(geolocation.latitude, geolocation.longitude);
    }
  }, [geolocation, weather]);

  const loadRecentSearches = async () => {
    const searches = await recentSearchesService.getRecentSearches();
    setRecentSearches(searches);
  };

  const loadWeatherByCoords = async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherService.getWeatherByCoords(lat, lon, unit),
        weatherService.getForecast(`${lat},${lon}`, unit).catch(() => []),
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const loadWeather = async (city: string) => {
    setLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherService.getCurrentWeather(city, unit),
        weatherService.getForecast(city, unit).catch(() => []),
      ]);

      setWeather(weatherData);
      setForecast(forecastData);

      await recentSearchesService.addSearch(weatherData.city, weatherData.country);
      await loadRecentSearches();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleUnit = async () => {
    const newUnit = unit === 'metric' ? 'imperial' : 'metric';
    setUnit(newUnit);

    if (weather) {
      setLoading(true);
      try {
        const [weatherData, forecastData] = await Promise.all([
          weatherService.getCurrentWeather(weather.city, newUnit),
          weatherService.getForecast(weather.city, newUnit).catch(() => []),
        ]);

        setWeather(weatherData);
        setForecast(forecastData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    }
  };

  const getBackgroundClass = () => {
    if (!weather) {
      return 'bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900';
    }

    const icon = weather.icon;
    if (icon.includes('01')) {
      return 'bg-gradient-to-br from-amber-400 via-orange-400 to-orange-500 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900';
    } else if (icon.includes('02') || icon.includes('03') || icon.includes('04')) {
      return 'bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900';
    } else if (icon.includes('09') || icon.includes('10') || icon.includes('11')) {
      return 'bg-gradient-to-br from-slate-500 via-slate-600 to-slate-700 dark:from-slate-900 dark:via-slate-800 dark:to-gray-900';
    } else if (icon.includes('13')) {
      return 'bg-gradient-to-br from-cyan-300 via-blue-300 to-blue-400 dark:from-slate-800 dark:via-slate-700 dark:to-slate-900';
    } else if (icon.includes('50')) {
      return 'bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500 dark:from-gray-800 dark:via-gray-700 dark:to-gray-900';
    }

    return 'bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900';
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${getBackgroundClass()}`}>
      <Header
        isDark={isDark}
        onToggleTheme={toggleTheme}
        unit={unit}
        onToggleUnit={toggleUnit}
      />

      <main className="max-w-7xl mx-auto px-4 pb-12">
        <div className="mb-12">
          <SearchBar onSearch={loadWeather} recentSearches={recentSearches} />
        </div>

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && weather && (
          <div className="space-y-8">
            <WeatherCard weather={weather} unit={unit} />
            {forecast.length > 0 && <Forecast forecast={forecast} unit={unit} />}
          </div>
        )}

        {!loading && !error && !weather && (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-white mb-4">
              Welcome to Weatherly
            </h2>
            <p className="text-xl text-white/90">
              Search for a city to get started
            </p>
          </div>
        )}
      </main>

      <footer className="text-center py-6 text-white/80 text-sm">
        
        
        <p>Data powered by OpenWeatherMap API</p>
        <p className="mt-2">&copy; 2025 Weatherly. All rights reserved.</p>
        <p>Made with <Heart className="inline text-red-500 mx-1" size={16} /> by Lokesh Modi</p>

      </footer>
    </div>
  );
}

export default App;
