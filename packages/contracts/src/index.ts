import { z } from 'zod';

export const sessionSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  expiresAt: z.string(),
});

export const userSummarySchema = z.object({
  id: z.string(),
  username: z.string(),
  displayName: z.string(),
  avatarUrl: z.string().url().nullable(),
  verified: z.boolean(),
});

export const profileSummarySchema = userSummarySchema.extend({
  bio: z.string().max(280).nullable(),
  isPrivate: z.boolean(),
  followers: z.number().int().nonnegative(),
  following: z.number().int().nonnegative(),
});

export const timelinePostSchema = z.object({
  id: z.string(),
  body: z.string(),
  topic: z.string(),
  createdAt: z.string(),
  likeCount: z.number().int().nonnegative(),
  commentCount: z.number().int().nonnegative(),
  imageUrls: z.array(z.string().url()).default([]),
  author: userSummarySchema,
});

export const storyCardSchema = z.object({
  id: z.string(),
  imageUrl: z.string().url(),
  expiresAt: z.string(),
  author: userSummarySchema,
});

export const conversationSummarySchema = z.object({
  id: z.string(),
  lastMessagePreview: z.string(),
  unreadCount: z.number().int().nonnegative(),
  updatedAt: z.string(),
  participant: userSummarySchema,
});

export const apiErrorSchema = z.object({
  message: z.string(),
  code: z.string(),
  details: z.record(z.string(), z.string()).optional(),
});

export type Session = z.infer<typeof sessionSchema>;
export type UserSummary = z.infer<typeof userSummarySchema>;
export type ProfileSummary = z.infer<typeof profileSummarySchema>;
export type TimelinePost = z.infer<typeof timelinePostSchema>;
export type StoryCard = z.infer<typeof storyCardSchema>;
export type ConversationSummary = z.infer<typeof conversationSummarySchema>;
export type ApiError = z.infer<typeof apiErrorSchema>;
