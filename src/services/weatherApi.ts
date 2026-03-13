import axios from 'axios';
import type { WeatherData, HourlyWeather, DailyWeather, WeatherCondition } from '../types/weather';

const OPENMETEO_BASE_URL = 'https://api.open-meteo.com/v1';
const GEOCODING_BASE_URL = 'https://geocoding-api.open-meteo.com/v1';

// 简单缓存机制，避免重复请求
// const weatherCache = new Map<string, { data: WeatherData; timestamp: number }>();
// const geocodingCache = new Map<string, { data: CityInfo[]; timestamp: number }>();
// const reverseGeocodingCache = new Map<string, { data: CityInfo | null; timestamp: number }>();
// const CACHE_DURATION = 5 * 60 * 1000; // 5分钟缓存

export interface CityInfo {
  name: string;
  country: string;
  lat: number;
  lon: number;
  id?: string;
}

export const popularCities: CityInfo[] = [
  { name: '北京', country: '中国', lat: 39.9042, lon: 116.4074 },
  { name: '上海', country: '中国', lat: 31.2304, lon: 121.4737 },
  { name: '广州', country: '中国', lat: 23.1291, lon: 113.2644 },
  { name: '深圳', country: '中国', lat: 22.5431, lon: 114.0579 },
  { name: '杭州', country: '中国', lat: 30.2741, lon: 120.1551 },
  { name: '成都', country: '中国', lat: 30.5728, lon: 104.0668 },
  { name: '武汉', country: '中国', lat: 30.5928, lon: 114.3055 },
  { name: '南京', country: '中国', lat: 32.0603, lon: 118.7969 },
];

function wmoCodeToDescription(code: number): string {
  const descriptions: Record<number, string> = {
    0: '晴朗',
    1: '大部晴朗',
    2: '局部多云',
    3: '多云',
    45: '雾',
    48: '雾凇',
    51: '小毛毛雨',
    53: '毛毛雨',
    55: '大毛毛雨',
    56: '冻毛毛雨',
    57: '大冻毛毛雨',
    61: '小雨',
    63: '中雨',
    65: '大雨',
    66: '小冻雨',
    67: '大冻雨',
    71: '小雪',
    73: '中雪',
    75: '大雪',
    77: '雪粒',
    80: '小阵雨',
    81: '阵雨',
    82: '大阵雨',
    85: '小阵雪',
    86: '大阵雪',
    95: '雷暴',
    96: '雷暴伴小冰雹',
    99: '雷暴伴大冰雹',
  };
  return descriptions[code] || '未知天气';
}

function wmoCodeToCondition(code: number): WeatherCondition {
  let main = 'Clouds';

  if (code === 0) {
    main = 'Clear';
  } else if (code >= 1 && code <= 3) {
    main = 'Clouds';
  } else if (code === 45 || code === 48) {
    main = 'Clouds';
  } else if ((code >= 51 && code <= 57) || (code >= 61 && code <= 67) || (code >= 80 && code <= 82) || (code >= 95 && code <= 99)) {
    main = 'Rain';
  } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    main = 'Snow';
  }

  return {
    id: code,
    main,
    description: wmoCodeToDescription(code),
    icon: code.toString(),
  };
}

// 判断是否是中文/汉字
function isChinese(text: string): boolean {
  return /[\u4e00-\u9fa5]/.test(text);
}

// 判断是否是中国相关
function isChinaRelated(country: string): boolean {
  const chinaNames = ['中国', 'China', 'CN', '中华人民共和国'];
  return chinaNames.some(name =>
    country && country.toLowerCase().includes(name.toLowerCase())
  );
}

// 常见城市名的别名/拼音映射
const cityAliases: Record<string, string[]> = {
  '西安': ['西安', 'xian', "xi'an"],
  '北京': ['北京', 'beijing'],
  '上海': ['上海', 'shanghai'],
  '广州': ['广州', 'guangzhou'],
  '深圳': ['深圳', 'shenzhen'],
};

// 计算匹配分数，用于排序搜索结果
function getMatchScore(cityName: string, country: string, query: string): number {
  const lowerCityName = cityName.toLowerCase();
  const lowerQuery = query.toLowerCase();

  let score = 0;

  // 中文城市优先
  if (isChinese(cityName)) score += 200;

  // 中国城市优先
  if (isChinaRelated(country)) score += 100;

  // 别名匹配检查
  const aliases = cityAliases[query] || [];
  if (aliases.some(alias => lowerCityName === alias.toLowerCase())) {
    score += 2000; // 别名完全匹配 - 最高优先级
  }
  else if (lowerCityName === lowerQuery) score += 1000; // 完全匹配
  else if (lowerCityName.startsWith(lowerQuery)) score += 500; // 开头匹配
  else if (lowerCityName.includes(lowerQuery)) score += 100; // 包含匹配

  return score;
}

export async function searchCity(query: string): Promise<CityInfo[]> {
  // 首先检查热门城市中是否有完全匹配
  const hotCityMatch = popularCities.find(city => city.name === query);

  // 如果热门城市中有完全匹配，直接返回它加上其他相关热门城市
  if (hotCityMatch) {
    const relatedHotCities = popularCities.filter(city => city.name.includes(query) && city.name !== query);
    return [hotCityMatch, ...relatedHotCities];
  }

  try {
    const response = await axios.get(`${GEOCODING_BASE_URL}/search`, {
      params: {
        name: query,
        count: 15,
        language: 'zh',
        format: 'json',
      },
    });

    let results: CityInfo[];
    if (!response.data.results) {
      results = popularCities.filter(city => city.name.includes(query));
    } else {
      results = response.data.results.map((loc: any) => ({
        name: loc.name,
        country: loc.country || loc.country_code || '中国',
        lat: loc.latitude,
        lon: loc.longitude,
        id: loc.id?.toString(),
      }));

      results.sort((a, b) => {
        const scoreA = getMatchScore(a.name, a.country, query);
        const scoreB = getMatchScore(b.name, b.country, query);
        return scoreB - scoreA;
      });
    }

    // 检查热门城市中是否有部分匹配，放到前面
    const hotCityPartialMatches = popularCities.filter(city => city.name.includes(query));
    if (hotCityPartialMatches.length > 0) {
      const otherResults = results.filter(city =>
        !hotCityPartialMatches.some(h => h.name === city.name && h.country === city.country)
      );
      return [...hotCityPartialMatches, ...otherResults];
    }

    return results;
  } catch (error) {
    console.error('Failed to search city:', error);
    return popularCities.filter(city => city.name.includes(query));
  }
}

export async function reverseGeocode(lat: number, lon: number): Promise<CityInfo | null> {
  console.log('Reverse geocoding:', lat, lon);

  try {
    const response = await axios.get(`${GEOCODING_BASE_URL}/reverse`, {
      params: {
        latitude: lat,
        longitude: lon,
        language: 'zh',
        format: 'json',
      },
    });

    console.log('Reverse geocode response:', response.data);

    let result: CityInfo | null = null;
    if (response.data.results && response.data.results.length > 0) {
      const loc = response.data.results[0];
      result = {
        name: loc.name,
        country: loc.country || loc.country_code || '中国',
        lat: loc.latitude,
        lon: loc.longitude,
        id: loc.id?.toString(),
      };
      console.log('Reverse geocode result:', result);
    }

    return result;
  } catch (error) {
    console.error('Failed to reverse geocode:', error);
    return null;
  }
}

export async function getWeatherByCity(city: string): Promise<WeatherData> {
  const cities = await searchCity(city);
  if (cities.length === 0) {
    const cityInfo = popularCities.find(c => c.name === city);
    if (cityInfo) {
      return getWeatherByCoords(cityInfo.lat, cityInfo.lon, cityInfo.name, cityInfo.country);
    }
    throw new Error('City not found');
  }
  return getWeatherByCoords(cities[0].lat, cities[0].lon, cities[0].name, cities[0].country);
}

export async function getWeatherByCityInfo(cityInfo: CityInfo): Promise<WeatherData> {
  return getWeatherByCoords(cityInfo.lat, cityInfo.lon, cityInfo.name, cityInfo.country);
}

export async function getWeatherByCoords(
  lat: number,
  lon: number,
  cityName?: string,
  country?: string
): Promise<WeatherData> {
  let finalCityName = cityName || '当前位置';
  let finalCountry = country || '中国';

  // 注意：浏览器端反向地理编码会有CORS限制，暂时不使用
  // 如需显示具体城市名，需要后端代理或使用其他服务

  try {
    const response = await axios.get(`${OPENMETEO_BASE_URL}/forecast`, {
      params: {
        latitude: lat,
        longitude: lon,
        current: [
          'temperature_2m',
          'relative_humidity_2m',
          'apparent_temperature',
          'precipitation',
          'weather_code',
          'wind_speed_10m',
          'wind_direction_10m',
          'surface_pressure',
          'cloud_cover',
        ].join(','),
        hourly: [
          'temperature_2m',
          'weather_code',
          'precipitation_probability',
        ].join(','),
        daily: [
          'weather_code',
          'temperature_2m_max',
          'temperature_2m_min',
          'precipitation_probability_max',
        ].join(','),
        timezone: 'auto',
        forecast_days: 7,
      },
    });

    const data = transformOpenMeteoData(
      response.data,
      finalCityName,
      finalCountry
    );

    return data;
  } catch (error) {
    console.error('Failed to fetch weather data:', error);
    throw error;
  }
}

function transformOpenMeteoData(
  data: any,
  cityName: string,
  country: string
): WeatherData {
  const current = data.current;
  const hourly = data.hourly;
  const daily = data.daily;

  const currentWeatherCondition = wmoCodeToCondition(current.weather_code);

  const hourlyData: HourlyWeather[] = [];

  if (hourly && hourly.time) {
    const startIndex = hourly.time.findIndex((t: string) => new Date(t) >= new Date());
    const start = startIndex >= 0 ? startIndex : 0;

    for (let i = start; i < Math.min(start + 24, hourly.time.length); i++) {
      const time = new Date(hourly.time[i]).getTime() / 1000;
      hourlyData.push({
        dt: time,
        temp: hourly.temperature_2m[i],
        weather: wmoCodeToCondition(hourly.weather_code[i]),
        pop: hourly.precipitation_probability[i] / 100,
      });
    }
  }

  const dailyData: DailyWeather[] = [];
  if (daily && daily.time) {
    for (let i = 0; i < daily.time.length; i++) {
      const time = new Date(daily.time[i]).getTime() / 1000;
      dailyData.push({
        dt: time,
        temp: {
          min: daily.temperature_2m_min[i],
          max: daily.temperature_2m_max[i],
        },
        weather: wmoCodeToCondition(daily.weather_code[i]),
        pop: daily.precipitation_probability_max[i] / 100,
      });
    }
  }

  return {
    city: cityName,
    country,
    current: {
      temp: current.temperature_2m,
      feels_like: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      pressure: current.surface_pressure,
      wind_speed: current.wind_speed_10m,
      wind_deg: current.wind_direction_10m,
      weather: currentWeatherCondition,
      visibility: 10,
      uv_index: 5,
    },
    hourly: hourlyData.length > 0 ? hourlyData : generateFallbackHourly(currentWeatherCondition),
    daily: dailyData.length > 0 ? dailyData : generateFallbackDaily(currentWeatherCondition),
  };
}

function generateFallbackHourly(weather: WeatherCondition): HourlyWeather[] {
  const hourly: HourlyWeather[] = [];
  const now = Math.floor(Date.now() / 1000);
  const baseTemp = 20;
  for (let i = 0; i < 24; i++) {
    hourly.push({
      dt: now + i * 3600,
      temp: baseTemp + Math.sin(i / 4) * 5,
      weather,
      pop: 0,
    });
  }
  return hourly;
}

function generateFallbackDaily(weather: WeatherCondition): DailyWeather[] {
  const daily: DailyWeather[] = [];
  const now = Math.floor(Date.now() / 1000);
  const baseTemp = 20;
  for (let i = 0; i < 7; i++) {
    daily.push({
      dt: now + i * 86400,
      temp: { min: baseTemp - 5, max: baseTemp + 5 },
      weather,
      pop: 0,
    });
  }
  return daily;
}
