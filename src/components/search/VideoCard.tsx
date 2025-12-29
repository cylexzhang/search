import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Heart, Eye, Bookmark, Share2, ExternalLink } from 'lucide-react';
import type { VideoResult } from '@/types/search';
import { formatNumber } from '@/lib/mock-data';

interface VideoCardProps {
  video: VideoResult;
  index: number;
}

export function VideoCard({ video, index }: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="masonry-item"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ scale: isHovered ? 1.02 : 1 }}
        transition={{ duration: 0.2 }}
        className="relative glass rounded-xl overflow-hidden cursor-pointer group"
      >
        {/* Thumbnail */}
        <div className="relative aspect-[9/16]">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover"
          />
          
          {/* Duration badge */}
          <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 rounded text-xs font-ui text-white">
            {video.duration}
          </div>

          {/* Play overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black/40 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: isHovered ? 1 : 0.8 }}
              className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            >
              <Play className="w-8 h-8 text-white fill-white" />
            </motion.div>
          </motion.div>

          {/* Quick actions */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-3 right-3 flex flex-col gap-2"
          >
            <button className="p-2 glass rounded-full hover:bg-white/20 transition-colors">
              <Bookmark className="w-4 h-4 text-white" />
            </button>
            <button className="p-2 glass rounded-full hover:bg-white/20 transition-colors">
              <Share2 className="w-4 h-4 text-white" />
            </button>
            <button className="p-2 glass rounded-full hover:bg-white/20 transition-colors">
              <ExternalLink className="w-4 h-4 text-white" />
            </button>
          </motion.div>
        </div>

        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
          {/* Creator */}
          <div className="flex items-center gap-2 mb-2">
            <img
              src={video.creator.avatar}
              alt={video.creator.username}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-sm font-ui text-white/90">{video.creator.username}</span>
          </div>

          {/* Title */}
          <p className="text-sm font-body text-white line-clamp-2 mb-2">{video.title}</p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs font-ui text-white/70">
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {formatNumber(video.views)}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5" />
              {formatNumber(video.likes)}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
