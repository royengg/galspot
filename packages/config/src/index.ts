export const APP_NAME = 'GalSpot';
export const API_PREFIX = '/api/v1';

export const timelineTopics = [
  'Campus',
  'Dating',
  'Career',
  'Beauty',
  'Friendships',
  'Rants',
] as const;

export type TimelineTopic = (typeof timelineTopics)[number];

export function requireEnv(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function optionalNumber(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}
