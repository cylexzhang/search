import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Logo } from '@/components/search/Logo';
import { SearchBar } from '@/components/search/SearchBar';
import { FilterPills } from '@/components/search/FilterPills';
import { SearchResults } from '@/components/search/SearchResults';
import { TrendingSidebar } from '@/components/search/TrendingSidebar';
import { 
  mockVideos, 
  mockUsers, 
  mockSounds, 
  mockHashtags, 
  trendingItems 
} from '@/lib/mock-data';
import type { SearchCategory, VideoResult, UserResult, SoundResult, HashtagResult } from '@/types/search';

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SearchCategory>('all');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  
  // Results state
  const [videos, setVideos] = useState<VideoResult[]>([]);
  const [users, setUsers] = useState<UserResult[]>([]);
  const [sounds, setSounds] = useState<SoundResult[]>([]);
  const [hashtags, setHashtags] = useState<HashtagResult[]>([]);

  // Load search history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('tiktok-search-history');
    if (saved) {
      setSearchHistory(JSON.parse(saved));
    }
  }, []);

  // Save search history to localStorage
  const saveToHistory = useCallback((query: string) => {
    setSearchHistory(prev => {
      const filtered = prev.filter(item => item !== query);
      const updated = [query, ...filtered].slice(0, 10);
      localStorage.setItem('tiktok-search-history', JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Simulate search with debounced API call
  const handleSearch = useCallback((query: string) => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    setHasSearched(true);
    saveToHistory(query);
    
    // Simulate API delay
    setTimeout(() => {
      // Filter mock data based on query
      const q = query.toLowerCase();
      
      setVideos(mockVideos.filter(v => 
        v.title.toLowerCase().includes(q) || 
        v.creator.username.toLowerCase().includes(q)
      ));
      
      setUsers(mockUsers.filter(u => 
        u.username.toLowerCase().includes(q) || 
        u.displayName.toLowerCase().includes(q) ||
        u.bio.toLowerCase().includes(q)
      ));
      
      setSounds(mockSounds.filter(s => 
        s.title.toLowerCase().includes(q) || 
        s.artist.toLowerCase().includes(q)
      ));
      
      setHashtags(mockHashtags.filter(h => 
        h.name.toLowerCase().includes(q)
      ));
      
      // If no specific matches, show all mock data
      if (
        !mockVideos.some(v => v.title.toLowerCase().includes(q) || v.creator.username.toLowerCase().includes(q)) &&
        !mockUsers.some(u => u.username.toLowerCase().includes(q) || u.displayName.toLowerCase().includes(q)) &&
        !mockSounds.some(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)) &&
        !mockHashtags.some(h => h.name.toLowerCase().includes(q))
      ) {
        setVideos(mockVideos);
        setUsers(mockUsers);
        setSounds(mockSounds);
        setHashtags(mockHashtags);
      }
      
      setIsLoading(false);
    }, 800);
  }, [saveToHistory]);

  const clearHistory = useCallback(() => {
    setSearchHistory([]);
    localStorage.removeItem('tiktok-search-history');
  }, []);

  const handleSelectHistoryItem = useCallback((item: string) => {
    setSearchQuery(item);
    handleSearch(item);
  }, [handleSearch]);

  const handleTrendingSelect = useCallback((text: string) => {
    setSearchQuery(text);
    handleSearch(text);
  }, [handleSearch]);

  return (
    <div className="min-h-screen bg-[#0f0f14] noise-overlay overflow-x-hidden">
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--tiktok-purple)] rounded-full blur-[150px] opacity-10" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[var(--tiktok-cyan)] rounded-full blur-[150px] opacity-5" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[var(--tiktok-pink)] rounded-full blur-[150px] opacity-5" />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="px-6 py-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Logo />
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="font-ui text-sm text-gray-400 hover:text-white transition-colors">Explore</a>
              <a href="#" className="font-ui text-sm text-gray-400 hover:text-white transition-colors">Trending</a>
              <a href="#" className="font-ui text-sm text-gray-400 hover:text-white transition-colors">Sounds</a>
            </nav>
          </div>
        </header>

        {/* Hero Search Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="px-6 pt-8 pb-12"
        >
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-white mb-4">
              Discover <span className="gradient-text">TikTok</span> Content
            </h1>
            <p className="font-body text-gray-400 text-lg max-w-xl mx-auto">
              Search millions of videos, creators, sounds, and trending hashtags
            </p>
          </div>

          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={handleSearch}
            searchHistory={searchHistory}
            onClearHistory={clearHistory}
            onSelectHistoryItem={handleSelectHistoryItem}
          />
        </motion.section>

        {/* Filters & Results */}
        {hasSearched && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="px-6 pb-20"
          >
            <div className="max-w-7xl mx-auto">
              <div className="mb-6">
                <FilterPills
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                />
              </div>

              <div className="flex gap-8">
                {/* Results */}
                <main className="flex-1 min-w-0">
                  <SearchResults
                    category={activeFilter}
                    videos={videos}
                    users={users}
                    sounds={sounds}
                    hashtags={hashtags}
                    isLoading={isLoading}
                    hasSearched={hasSearched}
                  />
                </main>

                {/* Trending Sidebar */}
                <TrendingSidebar
                  items={trendingItems}
                  onSelectItem={handleTrendingSelect}
                />
              </div>
            </div>
          </motion.section>
        )}

        {/* Initial state with trending */}
        {!hasSearched && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="px-6 pb-20"
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex gap-8">
                <main className="flex-1">
                  <SearchResults
                    category={activeFilter}
                    videos={[]}
                    users={[]}
                    sounds={[]}
                    hashtags={[]}
                    isLoading={false}
                    hasSearched={false}
                  />
                </main>
                <TrendingSidebar
                  items={trendingItems}
                  onSelectItem={handleTrendingSelect}
                />
              </div>
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}

export default Home;
