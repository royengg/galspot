import { createServer } from 'node:http';

import pino from 'pino';

import { createApp } from './app';
import { getEnv } from './env';
import { createSocketServer } from './lib/socket';

const logger = pino({
  name: 'galspot-api',
});

async function bootstrap() {
  const env = getEnv();
  const app = createApp();
  const server = createServer(app);

  createSocketServer(server);

  server.listen(env.API_PORT, () => {
    logger.info(`API listening on http://localhost:${env.API_PORT}`);
  });
}

bootstrap().catch((error) => {
  logger.error(error);
  process.exit(1);
});
