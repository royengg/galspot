import { describe, expect, it } from 'vitest';

import { conversationSummarySchema, sessionSchema, timelinePostSchema } from '../src/index';

describe('contracts', () => {
  it('parses a timeline post payload', () => {
    const payload = timelinePostSchema.parse({
      id: 'post_1',
      body: 'Late-night timeline thoughts from the beta.',
      topic: 'Rants',
      createdAt: new Date().toISOString(),
      likeCount: 42,
      commentCount: 8,
      imageUrls: ['https://example.com/post.jpg'],
      author: {
        id: 'user_1',
        username: 'naaz',
        displayName: 'Naaz A.',
        avatarUrl: 'https://example.com/avatar.jpg',
        verified: true,
      },
    });

    expect(payload.likeCount).toBe(42);
  });

  it('parses a conversation summary', () => {
    const payload = conversationSummarySchema.parse({
      id: 'conversation_1',
      lastMessagePreview: 'Reached home?',
      unreadCount: 1,
      updatedAt: new Date().toISOString(),
      participant: {
        id: 'user_2',
        username: 'samaira',
        displayName: 'Samaira',
        avatarUrl: null,
        verified: true,
      },
    });

    expect(payload.unreadCount).toBe(1);
  });

  it('parses a session token bundle', () => {
    const payload = sessionSchema.parse({
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
      expiresAt: new Date().toISOString(),
    });

    expect(payload.accessToken).toBe('access-token');
  });
});
