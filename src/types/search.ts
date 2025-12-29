export type SearchCategory = 'all' | 'videos' | 'users' | 'sounds' | 'hashtags';

export interface VideoResult {
  id: string;
  thumbnail: string;
  title: string;
  views: number;
  likes: number;
  creator: {
    username: string;
    avatar: string;
  };
  duration: string;
}

export interface UserResult {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  followers: number;
  verified: boolean;
  bio: string;
}

export interface SoundResult {
  id: string;
  title: string;
  artist: string;
  duration: string;
  usageCount: number;
  coverArt: string;
}

export interface HashtagResult {
  id: string;
  name: string;
  viewCount: number;
  videoCount: number;
  trending: boolean;
}

export interface SearchResults {
  videos: VideoResult[];
  users: UserResult[];
  sounds: SoundResult[];
  hashtags: HashtagResult[];
}

export interface TrendingItem {
  id: string;
  text: string;
  type: 'hashtag' | 'search';
  count?: number;
  isHot?: boolean;
}
