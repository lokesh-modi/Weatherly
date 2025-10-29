import { Moon, Sun, CloudRain, Gauge } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  unit: 'metric' | 'imperial';
  onToggleUnit: () => void;
}

export function Header({ isDark, onToggleTheme, unit, onToggleUnit }: HeaderProps) {
  return (
    <header className="relative z-10 py-6 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CloudRain size={32} className="text-blue-500 dark:text-blue-400" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Weatherly
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleUnit}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 transition-all shadow-md"
            aria-label="Toggle temperature unit"
          >
            <Gauge size={18} className="text-gray-700 dark:text-gray-300" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {unit === 'metric' ? '°C' : '°F'}
            </span>
          </button>

          <button
            onClick={onToggleTheme}
            className="p-3 rounded-xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-800 transition-all shadow-md"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun size={20} className="text-yellow-500" />
            ) : (
              <Moon size={20} className="text-gray-700" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
