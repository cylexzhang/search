import { motion } from 'framer-motion';
import { TrendingUp, Hash, Search, Flame } from 'lucide-react';
import type { TrendingItem } from '@/types/search';
import { formatNumber } from '@/lib/mock-data';

interface TrendingSidebarProps {
  items: TrendingItem[];
  onSelectItem: (text: string) => void;
}

export function TrendingSidebar({ items, onSelectItem }: TrendingSidebarProps) {
  return (
    <aside className="w-80 shrink-0 hidden xl:block">
      <div className="sticky top-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="glass rounded-2xl p-6"
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--tiktok-pink)] to-[var(--tiktok-purple)] flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-white text-lg">Trending</h2>
              <p className="text-xs font-ui text-gray-400">What's hot right now</p>
            </div>
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="ml-auto w-2 h-2 rounded-full bg-green-400"
            />
          </div>

          {/* Trending items */}
          <div className="space-y-2">
            {items.map((item, index) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelectItem(item.text)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-all duration-200 text-left group"
              >
                {/* Rank number */}
                <span className={`
                  w-6 h-6 flex items-center justify-center text-sm font-display font-bold rounded
                  ${index < 3 
                    ? 'bg-gradient-to-br from-[var(--tiktok-purple)] to-[var(--tiktok-cyan)] text-white' 
                    : 'text-gray-500'
                  }
                `}>
                  {index + 1}
                </span>

                {/* Icon */}
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                  {item.type === 'hashtag' ? (
                    <Hash className="w-4 h-4 text-[var(--tiktok-purple)]" />
                  ) : (
                    <Search className="w-4 h-4 text-[var(--tiktok-cyan)]" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-ui text-white truncate group-hover:text-[var(--tiktok-cyan)] transition-colors">
                    {item.text}
                  </p>
                  {item.count && (
                    <p className="text-xs font-ui text-gray-500">
                      {formatNumber(item.count)} searches
                    </p>
                  )}
                </div>

                {/* Hot badge */}
                {item.isHot && (
                  <motion.div
                    animate={{ 
                      rotate: [0, -10, 10, -10, 0],
                    }}
                    transition={{ 
                      duration: 0.5,
                      repeat: Infinity,
                      repeatDelay: 2
                    }}
                  >
                    <Flame className="w-4 h-4 text-[var(--tiktok-pink)]" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          {/* Radial glow */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--tiktok-pink)] rounded-full blur-[100px] opacity-20 pointer-events-none" />
        </motion.div>
      </div>
    </aside>
  );
}
