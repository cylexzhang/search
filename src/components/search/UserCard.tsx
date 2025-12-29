import { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, UserPlus, UserCheck } from 'lucide-react';
import type { UserResult } from '@/types/search';
import { formatNumber } from '@/lib/mock-data';

interface UserCardProps {
  user: UserResult;
  index: number;
}

export function UserCard({ user, index }: UserCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);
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
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.displayName}
              className="w-16 h-16 rounded-full object-cover ring-2 ring-[var(--tiktok-purple)]/30"
            />
            {user.verified && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[var(--tiktok-cyan)] rounded-full flex items-center justify-center">
                <BadgeCheck className="w-4 h-4 text-white" />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-ui font-semibold text-white truncate">
                {user.displayName}
              </h3>
            </div>
            <p className="text-sm font-ui text-gray-400">{user.username}</p>
            <p className="text-sm font-body text-gray-300 mt-1 line-clamp-2">{user.bio}</p>
            <p className="text-sm font-ui text-[var(--tiktok-cyan)] mt-2">
              {formatNumber(user.followers)} followers
            </p>
          </div>

          {/* Follow button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsFollowing(!isFollowing);
            }}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg font-ui text-sm font-medium transition-all duration-300
              ${isFollowing 
                ? 'glass text-white' 
                : 'bg-[var(--tiktok-pink)] text-white glow-pink hover:opacity-90'
              }
            `}
          >
            {isFollowing ? (
              <>
                <UserCheck className="w-4 h-4" />
                Following
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                Follow
              </>
            )}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
