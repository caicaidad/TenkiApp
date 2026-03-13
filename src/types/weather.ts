export interface WeatherData {
  city: string;
  country: string;
  current: CurrentWeather;
  hourly: HourlyWeather[];
  daily: DailyWeather[];
}

export interface CurrentWeather {
  temp: number;
  feels_like: number;
  humidity: number;
  pressure: number;
  wind_speed: number;
  wind_deg: number;
  weather: WeatherCondition;
  visibility: number;
  uv_index?: number;
}

export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface HourlyWeather {
  dt: number;
  temp: number;
  weather: WeatherCondition;
  pop: number; // 降水概率
}

export interface DailyWeather {
  dt: number;
  temp: {
    min: number;
    max: number;
  };
  weather: WeatherCondition;
  pop: number;
}

export type WeatherTheme = 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'default';

export interface WeatherSuggestion {
  type: 'clothing' | 'outdoor' | 'travel' | 'general';
  icon: string;
  title: string;
  description: string;
}
