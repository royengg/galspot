import 'dotenv/config';

import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
});

export type AppEnv = z.infer<typeof envSchema>;

export function getEnv(overrides?: Partial<NodeJS.ProcessEnv>): AppEnv {
  return envSchema.parse({
    NODE_ENV: process.env.NODE_ENV,
    API_PORT: process.env.API_PORT,
    DATABASE_URL: process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/galspot',
    REDIS_URL: process.env.REDIS_URL ?? 'redis://localhost:6379',
    ...overrides,
  });
}
