import type { GridTileId } from '@/components/ProfileGridTiles';
import { Colors } from '@/constants/colors';

export type UserProfile = {
  handle: string;
  name: string;
  initials: string;
  avatarColor: string;
  bio: string;
  posts: string;
  followers: string;
  following: string;
  gridTiles: GridTileId[];
};

export const USER_PROFILES: Record<string, UserProfile> = {
  'rohan.dev': {
    handle: 'rohan.dev',
    name: 'Rohan Kapoor',
    initials: 'RK',
    avatarColor: '#5EEAD4',
    bio: 'Small JavaScript helpers, one a day',
    posts: '41',
    followers: '2.4k',
    following: '180',
    gridTiles: ['code', 'sparkline', 'graph', 'dashboard', 'code', 'shapes'],
  },
  'meera.ui': {
    handle: 'meera.ui',
    name: 'Meera Iyer',
    initials: 'MI',
    avatarColor: '#F46D7A',
    bio: 'Motion, swipe cards and playful UI systems',
    posts: '32',
    followers: '3.1k',
    following: '214',
    gridTiles: ['shapes', 'mobile', 'dashboard', 'sparkline', 'graph', 'code'],
  },
  'kabir.ml': {
    handle: 'kabir.ml',
    name: 'Kabir Mehta',
    initials: 'KB',
    avatarColor: '#9580FF',
    bio: 'Applied ML, Python tools and evals',
    posts: '19',
    followers: '1.8k',
    following: '142',
    gridTiles: ['graph', 'sparkline', 'code', 'dashboard', 'code', 'mobile'],
  },
  'aisha.codes': {
    handle: 'aisha.codes',
    name: 'Aisha Sharma',
    initials: 'AS',
    avatarColor: Colors.accent,
    bio: 'Product designer who codes',
    posts: '24',
    followers: '1.2k',
    following: '312',
    gridTiles: ['dashboard', 'graph', 'mobile', 'code', 'shapes', 'sparkline'],
  },
};

export function getUserProfile(handle?: string): UserProfile {
  if (!handle) return USER_PROFILES['rohan.dev'];
  return USER_PROFILES[handle] ?? USER_PROFILES['rohan.dev'];
}
