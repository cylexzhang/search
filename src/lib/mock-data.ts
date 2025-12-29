import type { VideoResult, UserResult, SoundResult, HashtagResult, TrendingItem } from '@/types/search';

export const mockVideos: VideoResult[] = [
  {
    id: '1',
    thumbnail: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&q=80',
    title: 'Amazing dance moves 🔥',
    views: 2500000,
    likes: 156000,
    creator: { username: '@dancequeen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80' },
    duration: '0:15'
  },
  {
    id: '2',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80',
    title: 'Digital art process',
    views: 890000,
    likes: 67000,
    creator: { username: '@artmaster', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
    duration: '0:32'
  },
  {
    id: '3',
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    title: 'Workout routine that changed my life',
    views: 4200000,
    likes: 289000,
    creator: { username: '@fitnessguru', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
    duration: '0:45'
  },
  {
    id: '4',
    thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80',
    title: '5-minute pasta recipe',
    views: 1800000,
    likes: 134000,
    creator: { username: '@chefmike', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80' },
    duration: '0:58'
  },
  {
    id: '5',
    thumbnail: 'https://images.unsplash.com/photo-1682687982501-1e58ab814714?w=400&q=80',
    title: 'Sunset time-lapse 🌅',
    views: 567000,
    likes: 45000,
    creator: { username: '@naturelover', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80' },
    duration: '0:22'
  },
  {
    id: '6',
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
    title: 'Guitar cover gone viral',
    views: 3400000,
    likes: 245000,
    creator: { username: '@musicman', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' },
    duration: '1:02'
  },
  {
    id: '7',
    thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80',
    title: 'Fashion haul 2024',
    views: 789000,
    likes: 56000,
    creator: { username: '@styleicon', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&q=80' },
    duration: '0:48'
  },
  {
    id: '8',
    thumbnail: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=400&q=80',
    title: 'Morning routine ASMR',
    views: 1200000,
    likes: 89000,
    creator: { username: '@asmrvibes', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80' },
    duration: '0:35'
  }
];

export const mockUsers: UserResult[] = [
  {
    id: '1',
    username: '@dancequeen',
    displayName: 'Dance Queen 💃',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80',
    followers: 5200000,
    verified: true,
    bio: 'Professional dancer | Choreographer | Dance with me!'
  },
  {
    id: '2',
    username: '@artmaster',
    displayName: 'Art Master 🎨',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    followers: 2100000,
    verified: true,
    bio: 'Digital artist creating magic ✨'
  },
  {
    id: '3',
    username: '@fitnessguru',
    displayName: 'Fitness Guru 💪',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    followers: 8900000,
    verified: true,
    bio: 'Certified trainer | Transform your body'
  },
  {
    id: '4',
    username: '@chefmike',
    displayName: 'Chef Mike 👨‍🍳',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    followers: 3400000,
    verified: false,
    bio: 'Home cooking made easy | New recipes daily'
  }
];

export const mockSounds: SoundResult[] = [
  {
    id: '1',
    title: 'Original Sound - Summer Vibes',
    artist: 'DJ Wave',
    duration: '0:30',
    usageCount: 2500000,
    coverArt: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=100&q=80'
  },
  {
    id: '2',
    title: 'Trending Beat 2024',
    artist: 'BeatMaker Pro',
    duration: '0:15',
    usageCount: 5600000,
    coverArt: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=100&q=80'
  },
  {
    id: '3',
    title: 'Chill Lo-fi Mix',
    artist: 'LoFi Dreams',
    duration: '0:45',
    usageCount: 1200000,
    coverArt: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100&q=80'
  },
  {
    id: '4',
    title: 'Viral Dance Track',
    artist: 'Club Kings',
    duration: '0:20',
    usageCount: 8900000,
    coverArt: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=100&q=80'
  }
];

export const mockHashtags: HashtagResult[] = [
  { id: '1', name: '#fyp', viewCount: 45000000000, videoCount: 890000000, trending: true },
  { id: '2', name: '#dance', viewCount: 12000000000, videoCount: 234000000, trending: true },
  { id: '3', name: '#viral', viewCount: 28000000000, videoCount: 567000000, trending: false },
  { id: '4', name: '#cooking', viewCount: 5600000000, videoCount: 123000000, trending: true },
  { id: '5', name: '#fitness', viewCount: 8900000000, videoCount: 189000000, trending: false },
  { id: '6', name: '#art', viewCount: 3400000000, videoCount: 78000000, trending: true }
];

export const trendingItems: TrendingItem[] = [
  { id: '1', text: '#TikTokMadeMeBuyIt', type: 'hashtag', count: 12500000, isHot: true },
  { id: '2', text: 'dance challenge 2024', type: 'search', count: 8900000, isHot: true },
  { id: '3', text: '#GRWM', type: 'hashtag', count: 6700000, isHot: false },
  { id: '4', text: 'viral recipes', type: 'search', count: 4500000, isHot: true },
  { id: '5', text: '#OOTD', type: 'hashtag', count: 3200000, isHot: false },
  { id: '6', text: 'life hacks', type: 'search', count: 2800000, isHot: false },
  { id: '7', text: '#BookTok', type: 'hashtag', count: 2100000, isHot: true },
  { id: '8', text: 'morning routine', type: 'search', count: 1900000, isHot: false }
];

export const searchSuggestions = [
  'dance challenge',
  'cooking tutorials',
  'fitness motivation',
  'comedy skits',
  'art process',
  'fashion haul',
  'travel vlog',
  'pet videos',
  'diy crafts',
  'music covers'
];

export function formatNumber(num: number): string {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + 'B';
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}
