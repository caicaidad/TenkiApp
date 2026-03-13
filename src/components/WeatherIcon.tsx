import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning } from 'lucide-react';
import type { WeatherCondition } from '../types/weather';
import { getWeatherIconUrl } from '../utils/weatherTheme';

interface WeatherIconProps {
  condition: WeatherCondition;
  size?: number;
  useOpenWeather?: boolean;
}

export default function WeatherIcon({ condition, size = 64, useOpenWeather = false }: WeatherIconProps) {
  if (useOpenWeather) {
    return (
      <img
        src={getWeatherIconUrl(condition.icon)}
        alt={condition.description}
        style={{ width: size, height: size }}
        className="drop-shadow-lg"
      />
    );
  }

  const code = condition.id;
  const iconProps = { size, className: 'drop-shadow-lg' };

  if ((code >= 51 && code <= 57) || (code >= 61 && code <= 67) || (code >= 80 && code <= 82) || (code >= 95 && code <= 99)) {
    return <CloudRain {...iconProps} />;
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return <CloudSnow {...iconProps} />;
  }
  if (code === 0) {
    return <Sun {...iconProps} />;
  }
  if (code >= 1 && code <= 48) {
    return <Cloud {...iconProps} />;
  }

  const main = condition.main.toLowerCase();
  if (main.includes('rain') || main.includes('drizzle')) {
    return <CloudRain {...iconProps} />;
  }
  if (main.includes('snow')) {
    return <CloudSnow {...iconProps} />;
  }
  if (main.includes('thunderstorm') || main.includes('lightning')) {
    return <CloudLightning {...iconProps} />;
  }
  if (main.includes('cloud')) {
    return <Cloud {...iconProps} />;
  }
  if (main.includes('clear')) {
    return <Sun {...iconProps} />;
  }
  return <Cloud {...iconProps} />;
}
