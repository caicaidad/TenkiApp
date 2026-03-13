import { motion } from 'framer-motion';
import type { DailyWeather } from '../types/weather';
import WeatherIcon from './WeatherIcon';
import { formatTemperature } from '../utils/weatherTheme';

interface DailyForecastProps {
  daily: DailyWeather[];
  textColor: string;
}

export default function DailyForecast({ daily, textColor }: DailyForecastProps) {
  const formatDay = (dt: number) => {
    const date = new Date(dt * 1000);
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const today = new Date().toDateString();
    const targetDate = date.toDateString();
    if (today === targetDate) return '今天';
    return days[date.getDay()];
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="w-full"
    >
      <h3 className="text-lg font-semibold mb-3" style={{ color: textColor }}>
        7天预报
      </h3>
      <div className="space-y-2">
        {daily.slice(0, 7).map((day, index) => (
          <motion.div
            key={day.dt}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.05 }}
            className="flex items-center justify-between p-3 rounded-2xl backdrop-blur-sm"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <span className="font-medium w-16" style={{ color: textColor }}>
              {formatDay(day.dt)}
            </span>
            <div className="flex items-center gap-2">
              <WeatherIcon condition={day.weather} size={28} />
              {day.pop > 0.3 && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-400/30 text-white">
                  {Math.round(day.pop * 100)}%
                </span>
              )}
            </div>
            <div className="flex items-center gap-4">
              <span className="font-semibold w-12 text-right" style={{ color: textColor }}>
                {formatTemperature(day.temp.max)}
              </span>
              <span className="w-12 text-right opacity-70" style={{ color: textColor }}>
                {formatTemperature(day.temp.min)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
