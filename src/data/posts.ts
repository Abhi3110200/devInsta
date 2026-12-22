import type { CodeToken } from '@/components/CodeSnippetMedia';
import { Colors } from '@/constants/colors';

export type PostLiker = {
  id: string;
  initials: string;
  handle: string;
  avatarColor: string;
};

export type FeedPost = {
  id: string;
  author: string;
  initials: string;
  avatarColor: string;
  meta: string;
  likes: number;
  commentsCount: number;
  caption: string;
  fullDescription: string;
  shareSlug: string;
  hashtag: string;
  hashtags: string[];
  mediaType: 'dashboard' | 'code';
  filename?: string;
  codeLines?: CodeToken[][];
  likedBy: PostLiker[];
};

const DEBOUNCE_LINES: CodeToken[][] = [
  [
    { text: 'const ', tone: 'keyword' },
    { text: 'debounce', tone: 'fn' },
    { text: ' = (fn, ms) ', tone: 'plain' },
    { text: '=>', tone: 'keyword' },
    { text: ' {', tone: 'plain' },
  ],
  [
    { text: '  ', tone: 'plain' },
    { text: 'let ', tone: 'keyword' },
    { text: 't;', tone: 'plain' },
  ],
  [
    { text: '  ', tone: 'plain' },
    { text: 'return ', tone: 'keyword' },
    { text: '(...args) ', tone: 'plain' },
    { text: '=>', tone: 'keyword' },
    { text: ' {', tone: 'plain' },
  ],
  [
    { text: '    ', tone: 'plain' },
    { text: 'clearTimeout', tone: 'fn' },
    { text: '(t);', tone: 'plain' },
  ],
  [
    { text: '    t = ', tone: 'plain' },
    { text: 'setTimeout', tone: 'fn' },
    { text: '(fn, ms, ...args);', tone: 'plain' },
  ],
  [{ text: '  };', tone: 'plain' }],
  [{ text: '};', tone: 'plain' }],
];

export const FEED_POSTS: FeedPost[] = [
  {
    id: 'post-1',
    author: 'aisha.codes',
    initials: 'AS',
    avatarColor: Colors.accent,
    meta: '2 h ago · Flutter',
    likes: 128,
    commentsCount: 14,
    caption: 'Shipped a new dashboard.',
    fullDescription:
      'Shipped a new analytics dashboard with custom charts, smooth micro-interactions, and dark-first theming.',
    shareSlug: '8f2k',
    hashtag: '#flutter',
    hashtags: ['#flutter', '#dashboard'],
    mediaType: 'dashboard',
    likedBy: [
      {
        id: 'liker-rk',
        initials: 'RK',
        handle: 'rohan.dev',
        avatarColor: '#5EEAD4',
      },
      {
        id: 'liker-mi',
        initials: 'MI',
        handle: 'meera.ui',
        avatarColor: '#F46D7A',
      },
      {
        id: 'liker-kb',
        initials: 'KB',
        handle: 'kabir.ml',
        avatarColor: '#9580FF',
      },
    ],
  },
  {
    id: 'post-2',
    author: 'rohan.dev',
    initials: 'RK',
    avatarColor: '#5EEAD4',
    meta: '5 h ago · JavaScript',
    likes: 64,
    commentsCount: 9,
    caption: 'A tiny debounce helper for search boxes.',
    fullDescription:
      'A tiny debounce helper for search boxes. It waits until typing stops before calling the function.',
    shareSlug: '3d9m',
    hashtag: '#javascript',
    hashtags: ['#javascript', '#webdev'],
    mediaType: 'code',
    filename: 'debounce.js',
    codeLines: DEBOUNCE_LINES,
    likedBy: [
      {
        id: 'liker-as',
        initials: 'AS',
        handle: 'aisha.codes',
        avatarColor: Colors.accent,
      },
      {
        id: 'liker-mi',
        initials: 'MI',
        handle: 'meera.ui',
        avatarColor: '#F46D7A',
      },
      {
        id: 'liker-kb',
        initials: 'KB',
        handle: 'kabir.ml',
        avatarColor: '#9580FF',
      },
    ],
  },
];

export function getPostById(id?: string): FeedPost {
  return FEED_POSTS.find((post) => post.id === id) ?? FEED_POSTS[1];
}
