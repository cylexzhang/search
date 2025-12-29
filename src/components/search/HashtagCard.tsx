import { useState } from 'react';
import { motion } from 'framer-motion';
import { Hash, TrendingUp, Video, Eye } from 'lucide-react';
import type { HashtagResult } from '@/types/search';
import { formatNumber } from '@/lib/mock-data';

interface HashtagCardProps {
  hashtag: HashtagResult;
  index: number;
}

export function HashtagCard({ hashtag, index }: HashtagCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ scale: isHovered ? 1.02 : 1 }}
        transition={{ duration: 0.2 }}
        className="glass rounded-xl p-5 cursor-pointer group"
      >
        <div className="flex items-center gap-4">
          {/* Icon */}
          <div className={`
            w-14 h-14 rounded-xl flex items-center justify-center
            ${hashtag.trending 
              ? 'bg-gradient-to-br from-[var(--tiktok-purple)] to-[var(--tiktok-cyan)]' 
              : 'bg-white/10'
            }
          `}>
            <Hash className="w-7 h-7 text-white" />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-ui font-semibold text-white">{hashtag.name}</h3>
              {hashtag.trending && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-[var(--tiktok-pink)]/20 text-[var(--tiktok-pink)] text-xs font-ui rounded-full">
                  <TrendingUp className="w-3 h-3" />
                  Trending
                </span>
              )}
            </div>
            <div className="flex items-center gap-4 mt-2 text-sm font-ui text-gray-400">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {formatNumber(hashtag.viewCount)} views
              </span>
              <span className="flex items-center gap-1">
                <Video className="w-3.5 h-3.5" />
                {formatNumber(hashtag.videoCount)} videos
              </span>
            </div>
          </div>

          {/* Trending indicator */}
          {hashtag.trending && (
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="w-3 h-3 rounded-full bg-[var(--tiktok-pink)]"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
