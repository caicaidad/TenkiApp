import type { WeatherTheme, WeatherCondition } from '../types/weather';

export interface ThemeColors {
  gradient: [string, string];
  text: string;
  cardBg: string;
  cardBorder: string;
}

export const themeColors: Record<WeatherTheme, ThemeColors> = {
  sunny: {
    gradient: ['#FFB347', '#FFCC33'],
    text: '#2D1B00',
    cardBg: 'rgba(255, 255, 255, 0.25)',
    cardBorder: 'rgba(255, 255, 255, 0.4)',
  },
  cloudy: {
    gradient: ['#A8C3DC', '#C4D4E4'],
    text: '#1E293B',
    cardBg: 'rgba(255, 255, 255, 0.25)',
    cardBorder: 'rgba(255, 255, 255, 0.4)',
  },
  rainy: {
    gradient: ['#6B7B8C', '#4A6572'],
    text: '#F8FAFC',
    cardBg: 'rgba(255, 255, 255, 0.15)',
    cardBorder: 'rgba(255, 255, 255, 0.25)',
  },
  snowy: {
    gradient: ['#F0F8FF', '#E6F3FF'],
    text: '#1E3A5F',
    cardBg: 'rgba(255, 255, 255, 0.4)',
    cardBorder: 'rgba(255, 255, 255, 0.6)',
  },
  default: {
    gradient: ['#667eea', '#764ba2'],
    text: '#FFFFFF',
    cardBg: 'rgba(255, 255, 255, 0.15)',
    cardBorder: 'rgba(255, 255, 255, 0.25)',
  },
};

export function getWeatherTheme(condition: WeatherCondition): WeatherTheme {
  const code = condition.id;

  if ((code >= 51 && code <= 57) || (code >= 61 && code <= 67) || (code >= 80 && code <= 82) || (code >= 95 && code <= 99)) {
    return 'rainy';
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return 'snowy';
  }
  if (code === 0) {
    return 'sunny';
  }
  if (code >= 1 && code <= 48) {
    return 'cloudy';
  }

  const main = condition.main.toLowerCase();
  if (main.includes('rain') || main.includes('drizzle') || main.includes('thunderstorm')) {
    return 'rainy';
  }
  if (main.includes('snow')) {
    return 'snowy';
  }
  if (main.includes('clear')) {
    return 'sunny';
  }
  if (main.includes('clouds')) {
    return 'cloudy';
  }
  return 'default';
}

export function getWeatherIconUrl(iconCode: string): string {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

export function formatTemperature(temp: number): string {
  return `${Math.round(temp)}°`;
}
