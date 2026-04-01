import type { ConversationSummary, StoryCard, TimelinePost } from '@galspot/contracts';

const demoAuthors = {
  ria: {
    id: 'user_demo_1',
    username: 'ria',
    displayName: 'Ria Kapoor',
    avatarUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&q=80',
    verified: true,
  },
  sana: {
    id: 'user_demo_2',
    username: 'sana',
    displayName: 'Sana Mir',
    avatarUrl:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
    verified: true,
  },
} as const;

export const demoTimelinePosts: TimelinePost[] = [
  {
    id: 'post_demo_1',
    body: 'If the app feels like a private girls-only timeline, the first screen has to feel warm, opinionated, and safe.',
    topic: 'Rants',
    createdAt: '2026-04-01T10:30:00.000Z',
    likeCount: 182,
    commentCount: 34,
    imageUrls: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'],
    author: demoAuthors.ria,
  },
  {
    id: 'post_demo_2',
    body: 'Need a whole thread for tiny red flags nobody warned us about. The timeline should make text posts feel luxurious, not secondary.',
    topic: 'Dating',
    createdAt: '2026-04-01T09:15:00.000Z',
    likeCount: 89,
    commentCount: 12,
    imageUrls: [],
    author: demoAuthors.sana,
  },
];

export const demoStories: StoryCard[] = [
  {
    id: 'story_demo_1',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    expiresAt: '2026-04-02T10:30:00.000Z',
    author: demoAuthors.ria,
  },
  {
    id: 'story_demo_2',
    imageUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80',
    expiresAt: '2026-04-02T08:00:00.000Z',
    author: demoAuthors.sana,
  },
];

export const demoConversations: ConversationSummary[] = [
  {
    id: 'conversation_demo_1',
    updatedAt: '2026-04-01T11:10:00.000Z',
    lastMessagePreview: 'Reached home? Call me when free.',
    unreadCount: 2,
    participant: demoAuthors.sana,
  },
];
