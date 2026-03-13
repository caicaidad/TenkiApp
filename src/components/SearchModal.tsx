import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, MapPin, Clock } from 'lucide-react';
import { popularCities, searchCity } from '../services/weatherApi';
import type { CityInfo } from '../services/weatherApi';
import { useSearchHistory } from '../hooks/useSearchHistory';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCity: (city: CityInfo) => void;
  onUseLocation: () => void;
}

export default function SearchModal({ isOpen, onClose, onSelectCity, onUseLocation }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityInfo[]>([]);
  const { history, addToHistory, clearHistory } = useSearchHistory();

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length > 0) {
      const fetchResults = async () => {
        const cities = await searchCity(query);
        setResults(cities);
      };
      fetchResults();
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSelectCity = (city: CityInfo) => {
    addToHistory(city);
    onSelectCity(city);
    onClose();
  };

  const hasQuery = query.trim().length > 0;
  const hasHistory = history.length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 max-h-[80vh] bg-white/95 backdrop-blur-xl rounded-t-3xl z-50 overflow-hidden flex flex-col"
          >
            <div className="p-4 border-b border-gray-200">
              <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
              <div className="flex items-center gap-3">
                <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
                  <X size={20} className="text-gray-600" />
                </button>
                <div className="flex-1 relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="搜索城市..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    autoFocus
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <button
                onClick={onUseLocation}
                className="w-full flex items-center gap-3 p-4 bg-blue-50 rounded-xl mb-4 hover:bg-blue-100 transition-colors"
              >
                <div className="p-2 bg-blue-500 rounded-full">
                  <MapPin size={20} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-blue-700">使用当前位置</p>
                  <p className="text-sm text-blue-500">自动获取所在城市天气</p>
                </div>
              </button>

              {!hasQuery && hasHistory && (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-gray-500 flex items-center gap-2">
                      <Clock size={16} />
                      搜索历史
                    </h3>
                    <button
                      onClick={clearHistory}
                      className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                    >
                      清空
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
                    {history.map((city) => (
                      <button
                        key={`${city.name}-${city.searchedAt}`}
                        onClick={() => handleSelectCity(city)}
                        className="p-3 text-left bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors"
                      >
                        <p className="font-medium text-gray-800">{city.name}</p>
                        <p className="text-xs text-gray-500">{city.country}</p>
                      </button>
                    ))}
                  </div>
                </>
              )}

              <h3 className="text-sm font-semibold text-gray-500 mb-3">热门城市 🔥</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
                {popularCities.map((city) => (
                  <button
                    key={city.name}
                    onClick={() => handleSelectCity(city)}
                    className="p-3 text-left bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    <p className="font-medium text-gray-800">{city.name}</p>
                    <p className="text-xs text-gray-500">{city.country}</p>
                  </button>
                ))}
              </div>

              {hasQuery && results.length > 0 && (
                <>
                  <h3 className="text-sm font-semibold text-gray-500 mb-3">搜索结果</h3>
                  <div className="space-y-2">
                    {results.map((city, index) => (
                      <button
                        key={`${city.name}-${city.lat}-${city.lon}-${index}`}
                        onClick={() => handleSelectCity(city)}
                        className="w-full flex items-center gap-3 p-3 text-left bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <MapPin size={18} className="text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-800">{city.name}</p>
                          <p className="text-xs text-gray-500">{city.country}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
