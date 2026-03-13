import { motion } from 'framer-motion';
import { Lightbulb, Sun, CloudRain, Thermometer, Wind, Droplets, CloudSnow } from 'lucide-react';
import type { WeatherSuggestion as WeatherSuggestionType } from '../types/weather';

interface WeatherSuggestionProps {
  suggestions: WeatherSuggestionType[];
  textColor: string;
  cardBg: string;
  cardBorder: string;
}

const iconMap: Record<string, React.ElementType> = {
  sun: Sun,
  'cloud-rain': CloudRain,
  'cloud-snow': CloudSnow,
  thermometer: Thermometer,
  wind: Wind,
  droplets: Droplets,
  lightbulb: Lightbulb,
};

export default function WeatherSuggestion({ suggestions, textColor, cardBg, cardBorder }: WeatherSuggestionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="w-full"
    >
      <h3 className="text-lg font-semibold mb-3 flex items-center gap-2" style={{ color: textColor }}>
        <Lightbulb size={20} />
        AI天气建议
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {suggestions.map((suggestion, index) => {
          const Icon = iconMap[suggestion.icon] || Lightbulb;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="p-4 rounded-2xl backdrop-blur-sm"
              style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 p-2 rounded-full bg-white/20">
                  <Icon size={20} style={{ color: textColor }} />
                </div>
                <div>
                  <h4 className="font-semibold" style={{ color: textColor }}>
                    {suggestion.title}
                  </h4>
                  <p className="text-sm opacity-80 mt-1" style={{ color: textColor }}>
                    {suggestion.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
