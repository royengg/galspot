import { apiErrorSchema, timelinePostSchema } from '@galspot/contracts';

export type ApiClientOptions = {
  baseUrl: string;
  fetchImpl?: typeof fetch;
};

export const queryKeys = {
  timeline: ['timeline'] as const,
  stories: ['stories'] as const,
  inbox: ['inbox'] as const,
  profile: (username: string) => ['profile', username] as const,
};

export function createApiClient(options: ApiClientOptions) {
  const fetcher = options.fetchImpl ?? fetch;

  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetcher(new URL(path, options.baseUrl), {
      ...init,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...init?.headers,
      },
    });

    if (!response.ok) {
      const errorJson = await response.json().catch(() => ({
        code: 'UNKNOWN_ERROR',
        message: 'Request failed',
      }));

      throw apiErrorSchema.parse(errorJson);
    }

    return (await response.json()) as T;
  }

  return {
    getMeta: () => request<{ name: string; version: string; environment: string }>('/api/v1/meta'),
    getTimeline: async () =>
      timelinePostSchema.array().parse(await request<unknown[]>('/api/v1/timeline')),
  };
}
