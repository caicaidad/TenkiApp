import { motion } from 'framer-motion';
import { MapPin, Wind, Droplets, Thermometer, Eye, Gauge } from 'lucide-react';
import type { WeatherData } from '../types/weather';
import WeatherIcon from './WeatherIcon';
import { formatTemperature } from '../utils/weatherTheme';

interface WeatherCardProps {
  weather: WeatherData;
  textColor: string;
  cardBg: string;
  cardBorder: string;
  onLocationClick: () => void;
}

export default function WeatherCard({ weather, textColor, cardBg, cardBorder, onLocationClick }: WeatherCardProps) {
  const { current, city, country } = weather;

  const details = [
    { icon: Thermometer, label: '体感温度', value: formatTemperature(current.feels_like) },
    { icon: Droplets, label: '湿度', value: `${current.humidity}%` },
    { icon: Wind, label: '风速', value: `${current.wind_speed.toFixed(1)} m/s` },
    { icon: Eye, label: '能见度', value: `${(current.visibility / 1000).toFixed(1)} km` },
    { icon: Gauge, label: '气压', value: `${current.pressure} hPa` },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onLocationClick}
          className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <MapPin size={20} style={{ color: textColor }} />
          <span className="text-lg font-semibold" style={{ color: textColor }}>
            {city}, {country}
          </span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <WeatherIcon condition={current.weather} size={120} />
        </motion.div>
        <div className="text-center sm:text-left">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="text-8xl font-extralight leading-none"
            style={{ color: textColor }}
          >
            {formatTemperature(current.temp)}
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl font-medium capitalize mt-2"
            style={{ color: textColor }}
          >
            {current.weather.description}
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="grid grid-cols-3 sm:grid-cols-5 gap-3"
      >
        {details.map((detail, index) => {
          const Icon = detail.icon;
          return (
            <motion.div
              key={detail.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 + index * 0.05 }}
              className="flex flex-col items-center p-3 rounded-2xl backdrop-blur-sm"
              style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
            >
              <Icon size={20} style={{ color: textColor, opacity: 0.8 }} />
              <span className="text-xs mt-1 opacity-70" style={{ color: textColor }}>
                {detail.label}
              </span>
              <span className="text-sm font-semibold mt-0.5" style={{ color: textColor }}>
                {detail.value}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
