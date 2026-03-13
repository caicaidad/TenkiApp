import { useState, useEffect, useCallback } from 'react';
import type { CityInfo } from '../services/weatherApi';

const STORAGE_KEY = 'weather_search_history';
const MAX_HISTORY = 10;

export interface SearchHistoryItem extends CityInfo {
  searchedAt: number;
}

export function useSearchHistory() {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  const saveToStorage = useCallback((items: SearchHistoryItem[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, []);

  const addToHistory = useCallback((city: CityInfo) => {
    setHistory(prev => {
      const filtered = prev.filter(
        (item) => !(item.name === city.name && item.country === city.country)
      );

      const newHistory: SearchHistoryItem[] = [
        { ...city, searchedAt: Date.now() },
        ...filtered,
      ].slice(0, MAX_HISTORY);

      saveToStorage(newHistory);
      return newHistory;
    });
  }, [saveToStorage]);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    history,
    addToHistory,
    clearHistory,
  };
}
