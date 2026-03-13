import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Loader2, RefreshCw } from 'lucide-react';
import WeatherCard from './components/WeatherCard';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import WeatherSuggestion from './components/WeatherSuggestion';
import SearchModal from './components/SearchModal';
import { useWeather } from './hooks/useWeather';
import { getWeatherTheme, themeColors } from './utils/weatherTheme';
import type { ThemeColors } from './utils/weatherTheme';
import type { CityInfo } from './services/weatherApi';

function App() {
  const { weather, suggestions, loading, error, fetchByCity, fetchByCoords, fetchByCityInfo } = useWeather();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeColors>(themeColors.default);

  useEffect(() => {
    if (weather) {
      const weatherTheme = getWeatherTheme(weather.current.weather);
      setTheme(themeColors[weatherTheme]);
    }
  }, [weather]);

  const handleUseLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchByCoords(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          console.error('Geolocation error:', err);
          alert('无法获取位置信息，请手动选择城市');
        }
      );
    } else {
      alert('您的浏览器不支持定位功能');
    }
    setIsSearchOpen(false);
  };

  const handleSelectCity = (city: CityInfo) => {
    fetchByCityInfo(city);
  };

  const backgroundStyle = {
    background: `linear-gradient(135deg, ${theme.gradient[0]} 0%, ${theme.gradient[1]} 100%)`,
    minHeight: '100vh',
  };

  return (
    <div className="relative" style={backgroundStyle}>
      <div className="min-h-screen p-4 sm:p-6 max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold" style={{ color: theme.text }}>
            天气
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-3 rounded-full backdrop-blur-sm hover:scale-105 transition-transform"
              style={{ backgroundColor: theme.cardBg, border: `1px solid ${theme.cardBorder}` }}
            >
              <Search size={20} style={{ color: theme.text }} />
            </button>
            <button
              onClick={handleUseLocation}
              className="p-3 rounded-full backdrop-blur-sm hover:scale-105 transition-transform"
              style={{ backgroundColor: theme.cardBg, border: `1px solid ${theme.cardBorder}` }}
            >
              <MapPin size={20} style={{ color: theme.text }} />
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {loading && !weather ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <Loader2 size={48} className="animate-spin" style={{ color: theme.text }} />
              <p className="mt-4 text-lg" style={{ color: theme.text }}>
                加载天气数据中...
              </p>
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <p className="text-lg mb-4" style={{ color: theme.text }}>
                {error}
              </p>
              <button
                onClick={() => fetchByCity('Beijing')}
                className="px-6 py-3 rounded-full font-semibold flex items-center gap-2"
                style={{ backgroundColor: theme.cardBg, border: `1px solid ${theme.cardBorder}`, color: theme.text }}
              >
                <RefreshCw size={18} />
                重试
              </button>
            </motion.div>
          ) : weather ? (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <WeatherCard
                weather={weather}
                textColor={theme.text}
                cardBg={theme.cardBg}
                cardBorder={theme.cardBorder}
                onLocationClick={() => setIsSearchOpen(true)}
              />
              <HourlyForecast hourly={weather.hourly} textColor={theme.text} />
              <DailyForecast daily={weather.daily} textColor={theme.text} />
              <WeatherSuggestion
                suggestions={suggestions}
                textColor={theme.text}
                cardBg={theme.cardBg}
                cardBorder={theme.cardBorder}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <footer className="mt-12 text-center pb-8">
          <p className="text-sm opacity-60" style={{ color: theme.text }}>
            数据来源: OpenWeatherMap (演示模式)
          </p>
        </footer>
      </div>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectCity={handleSelectCity}
        onUseLocation={handleUseLocation}
      />
    </div>
  );
}

export default App;
