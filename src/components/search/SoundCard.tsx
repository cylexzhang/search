import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Music2, Users } from 'lucide-react';
import type { SoundResult } from '@/types/search';
import { formatNumber } from '@/lib/mock-data';

interface SoundCardProps {
  sound: SoundResult;
  index: number;
}

export function SoundCard({ sound, index }: SoundCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const progressRef = useRef(0);

  // Generate waveform bars
  const waveformBars = Array.from({ length: 40 }, () => Math.random() * 100);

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
          {/* Cover art with play button */}
          <div className="relative">
            <img
              src={sound.coverArt}
              alt={sound.title}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                setIsPlaying(!isPlaying);
              }}
              className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white fill-white" />
              ) : (
                <Play className="w-6 h-6 text-white fill-white" />
              )}
            </motion.button>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-ui font-semibold text-white truncate">{sound.title}</h3>
            <p className="text-sm font-ui text-gray-400 flex items-center gap-1">
              <Music2 className="w-3.5 h-3.5" />
              {sound.artist}
            </p>
            <p className="text-sm font-ui text-[var(--tiktok-cyan)] flex items-center gap-1 mt-1">
              <Users className="w-3.5 h-3.5" />
              {formatNumber(sound.usageCount)} videos
            </p>
          </div>

          {/* Duration */}
          <div className="text-sm font-ui text-gray-400">
            {sound.duration}
          </div>
        </div>

        {/* Waveform visualization */}
        <div className="mt-4 flex items-end gap-0.5 h-8">
          {waveformBars.map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ 
                height: `${height}%`,
                backgroundColor: isPlaying && i < progressRef.current 
                  ? 'var(--tiktok-cyan)' 
                  : 'rgba(139, 92, 246, 0.5)'
              }}
              transition={{ 
                delay: i * 0.01, 
                duration: 0.2,
                ease: 'easeOut'
              }}
              className="flex-1 rounded-full min-w-[2px]"
              style={{
                background: isPlaying 
                  ? `linear-gradient(to top, var(--tiktok-purple), var(--tiktok-cyan))`
                  : 'rgba(139, 92, 246, 0.3)'
              }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
