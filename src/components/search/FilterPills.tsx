import { motion } from 'framer-motion';
import { Video, Users, Music, Hash, Sparkles } from 'lucide-react';
import type { SearchCategory } from '@/types/search';

interface FilterPillsProps {
  activeFilter: SearchCategory;
  onFilterChange: (filter: SearchCategory) => void;
}

const filters: { id: SearchCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'All', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'videos', label: 'Videos', icon: <Video className="w-4 h-4" /> },
  { id: 'users', label: 'Users', icon: <Users className="w-4 h-4" /> },
  { id: 'sounds', label: 'Sounds', icon: <Music className="w-4 h-4" /> },
  { id: 'hashtags', label: 'Hashtags', icon: <Hash className="w-4 h-4" /> }
];

export function FilterPills({ activeFilter, onFilterChange }: FilterPillsProps) {
  return (
    <div className="flex gap-3 overflow-x-auto scrollbar-hide py-2 px-1">
      {filters.map((filter) => (
        <motion.button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className={`
            relative flex items-center gap-2 px-5 py-2.5 rounded-full font-ui text-sm font-medium
            transition-all duration-300 whitespace-nowrap
            ${activeFilter === filter.id 
              ? 'text-white' 
              : 'text-gray-400 hover:text-white glass glass-hover'
            }
          `}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {activeFilter === filter.id && (
            <motion.div
              layoutId="activeFilter"
              className="absolute inset-0 bg-gradient-to-r from-[var(--tiktok-purple)] to-[var(--tiktok-cyan)] rounded-full glow-purple"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            {filter.icon}
            {filter.label}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
