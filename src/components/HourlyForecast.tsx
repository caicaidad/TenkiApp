import { motion } from 'framer-motion';
import type { HourlyWeather } from '../types/weather';
import WeatherIcon from './WeatherIcon';
import { formatTemperature } from '../utils/weatherTheme';

interface HourlyForecastProps {
  hourly: HourlyWeather[];
  textColor: string;
}

export default function HourlyForecast({ hourly, textColor }: HourlyForecastProps) {
  const formatTime = (dt: number) => {
    const date = new Date(dt * 1000);
    return date.getHours() + ':00';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="w-full"
    >
      <h3 className="text-lg font-semibold mb-3" style={{ color: textColor }}>
        24小时预报
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2">
        {hourly.slice(0, 24).map((hour, index) => (
          <motion.div
            key={hour.dt}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.02 }}
            className="flex-shrink-0 flex flex-col items-center p-3 rounded-2xl min-w-[70px] backdrop-blur-sm"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            <span className="text-sm mb-2" style={{ color: textColor }}>
              {formatTime(hour.dt)}
            </span>
            <WeatherIcon condition={hour.weather} size={32} />
            <span className="text-lg font-semibold mt-2" style={{ color: textColor }}>
              {formatTemperature(hour.temp)}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
