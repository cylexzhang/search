import { useState, useRef, useEffect } from 'react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { searchSuggestions } from '@/lib/mock-data';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (query: string) => void;
  searchHistory: string[];
  onClearHistory: () => void;
  onSelectHistoryItem: (item: string) => void;
}

export function SearchBar({
  value,
  onChange,
  onSearch,
  searchHistory,
  onClearHistory,
  onSelectHistoryItem
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value.length > 0) {
      const filtered = searchSuggestions.filter(s => 
        s.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [value]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value.trim());
      setIsFocused(false);
    }
  };

  const handleSelect = (item: string) => {
    onChange(item);
    onSearch(item);
    setIsFocused(false);
  };

  const showDropdown = isFocused && (searchHistory.length > 0 || suggestions.length > 0 || value.length === 0);

  return (
    <div ref={containerRef} className="relative w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit}>
        <div
          className={`
            relative flex items-center h-[72px] px-8 rounded-2xl
            glass transition-all duration-300
            ${isFocused ? 'glow-purple border-[var(--tiktok-purple)]' : ''}
          `}
        >
          <Search className="w-7 h-7 text-gray-400 mr-4" />
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder="Search videos, creators, sounds, hashtags..."
            className="flex-1 bg-transparent text-xl font-ui text-white placeholder:text-gray-500 focus:outline-none"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          )}
          <button
            type="submit"
            className="ml-4 px-6 py-3 bg-gradient-to-r from-[var(--tiktok-purple)] to-[var(--tiktok-cyan)] rounded-xl font-ui font-medium text-white hover:opacity-90 transition-opacity"
          >
            Search
          </button>
        </div>
      </form>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 glass rounded-xl overflow-hidden z-50"
          >
            {/* Search History */}
            {value.length === 0 && searchHistory.length > 0 && (
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-ui text-gray-400">Recent Searches</span>
                  <button
                    onClick={onClearHistory}
                    className="text-xs font-ui text-[var(--tiktok-pink)] hover:underline"
                  >
                    Clear all
                  </button>
                </div>
                <div className="space-y-1">
                  {searchHistory.map((item, index) => (
                    <motion.button
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => onSelectHistoryItem(item)}
                      className="flex items-center gap-3 w-full p-3 hover:bg-white/10 rounded-lg transition-colors text-left"
                    >
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="font-body text-gray-300">{item}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div className="p-4">
                <span className="text-sm font-ui text-gray-400 mb-3 block">Suggestions</span>
                <div className="space-y-1">
                  {suggestions.map((item, index) => (
                    <motion.button
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleSelect(item)}
                      className="flex items-center gap-3 w-full p-3 hover:bg-white/10 rounded-lg transition-colors text-left"
                    >
                      <TrendingUp className="w-4 h-4 text-[var(--tiktok-cyan)]" />
                      <span className="font-body text-gray-300">{item}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Default suggestions when empty */}
            {value.length === 0 && searchHistory.length === 0 && (
              <div className="p-4">
                <span className="text-sm font-ui text-gray-400 mb-3 block">Try searching for</span>
                <div className="space-y-1">
                  {searchSuggestions.slice(0, 5).map((item, index) => (
                    <motion.button
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleSelect(item)}
                      className="flex items-center gap-3 w-full p-3 hover:bg-white/10 rounded-lg transition-colors text-left"
                    >
                      <Search className="w-4 h-4 text-gray-500" />
                      <span className="font-body text-gray-300">{item}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
