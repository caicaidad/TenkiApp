import { useState, useEffect, useCallback } from 'react';
import type { WeatherData } from '../types/weather';
import { getWeatherByCity, getWeatherByCoords, getWeatherByCityInfo } from '../services/weatherApi';
import type { CityInfo } from '../services/weatherApi';
import { generateSuggestions } from '../services/suggestionEngine';
import type { WeatherSuggestion } from '../types/weather';

interface UseWeatherReturn {
  weather: WeatherData | null;
  suggestions: WeatherSuggestion[];
  loading: boolean;
  error: string | null;
  fetchByCity: (city: string) => Promise<void>;
  fetchByCoords: (lat: number, lon: number) => Promise<void>;
  fetchByCityInfo: (cityInfo: CityInfo) => Promise<void>;
}

export function useWeather(): UseWeatherReturn {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [suggestions, setSuggestions] = useState<WeatherSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchByCity = useCallback(async (city: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCity(city);
      setWeather(data);
      setSuggestions(generateSuggestions(data.current));
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取天气数据失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCoords(lat, lon);
      setWeather(data);
      setSuggestions(generateSuggestions(data.current));
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取天气数据失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByCityInfo = useCallback(async (cityInfo: CityInfo) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherByCityInfo(cityInfo);
      setWeather(data);
      setSuggestions(generateSuggestions(data.current));
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取天气数据失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchByCity('北京');
  }, [fetchByCity]);

  return {
    weather,
    suggestions,
    loading,
    error,
    fetchByCity,
    fetchByCoords,
    fetchByCityInfo,
  };
}
