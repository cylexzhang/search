import { motion } from 'framer-motion';
import type { SearchCategory, VideoResult, UserResult, SoundResult, HashtagResult } from '@/types/search';
import { VideoCard } from './VideoCard';
import { UserCard } from './UserCard';
import { SoundCard } from './SoundCard';
import { HashtagCard } from './HashtagCard';
import { Skeleton } from '@/components/ui/skeleton';

interface SearchResultsProps {
  category: SearchCategory;
  videos: VideoResult[];
  users: UserResult[];
  sounds: SoundResult[];
  hashtags: HashtagResult[];
  isLoading: boolean;
  hasSearched: boolean;
}

export function SearchResults({
  category,
  videos,
  users,
  sounds,
  hashtags,
  isLoading,
  hasSearched
}: SearchResultsProps) {
  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Skeleton for videos grid */}
        <div className="masonry-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="masonry-item">
              <Skeleton className="aspect-[9/16] rounded-xl bg-white/5" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!hasSearched) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-32 h-32 mb-6 rounded-full bg-gradient-to-br from-[var(--tiktok-purple)]/20 to-[var(--tiktok-cyan)]/20 flex items-center justify-center">
          <svg className="w-16 h-16 text-[var(--tiktok-purple)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="font-display font-bold text-2xl text-white mb-2">Discover Amazing Content</h3>
        <p className="font-body text-gray-400 max-w-md">
          Search for videos, creators, sounds, and trending hashtags. Start typing to explore the TikTok universe.
        </p>
      </motion.div>
    );
  }

  const showVideos = category === 'all' || category === 'videos';
  const showUsers = category === 'all' || category === 'users';
  const showSounds = category === 'all' || category === 'sounds';
  const showHashtags = category === 'all' || category === 'hashtags';

  const hasResults = 
    (showVideos && videos.length > 0) ||
    (showUsers && users.length > 0) ||
    (showSounds && sounds.length > 0) ||
    (showHashtags && hashtags.length > 0);

  if (!hasResults) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-32 h-32 mb-6 rounded-full bg-white/5 flex items-center justify-center">
          <svg className="w-16 h-16 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M12 12h-.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="font-display font-bold text-2xl text-white mb-2">No Results Found</h3>
        <p className="font-body text-gray-400">Try different keywords or explore trending content</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Users Section */}
      {showUsers && users.length > 0 && (
        <section>
          {category === 'all' && (
            <h2 className="font-display font-bold text-xl text-white mb-4">Creators</h2>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {users.map((user, index) => (
              <UserCard key={user.id} user={user} index={index} />
            ))}
          </div>
        </section>
      )}

      {/* Hashtags Section */}
      {showHashtags && hashtags.length > 0 && (
        <section>
          {category === 'all' && (
            <h2 className="font-display font-bold text-xl text-white mb-4">Hashtags</h2>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hashtags.map((hashtag, index) => (
              <HashtagCard key={hashtag.id} hashtag={hashtag} index={index} />
            ))}
          </div>
        </section>
      )}

      {/* Sounds Section */}
      {showSounds && sounds.length > 0 && (
        <section>
          {category === 'all' && (
            <h2 className="font-display font-bold text-xl text-white mb-4">Sounds</h2>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sounds.map((sound, index) => (
              <SoundCard key={sound.id} sound={sound} index={index} />
            ))}
          </div>
        </section>
      )}

      {/* Videos Section */}
      {showVideos && videos.length > 0 && (
        <section>
          {category === 'all' && (
            <h2 className="font-display font-bold text-xl text-white mb-4">Videos</h2>
          )}
          <div className="masonry-grid">
            {videos.map((video, index) => (
              <VideoCard key={video.id} video={video} index={index} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
