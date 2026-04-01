import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';
import helmet from 'helmet';
import pino from 'pino';

import { createApiRouter } from './router';

const logger = pino({
  name: 'galspot-api',
});

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '2mb' }));
  app.use(cookieParser());

  app.get('/health', (_request, response) => {
    response.json({
      status: 'ok',
      service: 'api',
      timestamp: new Date().toISOString(),
    });
  });

  app.use(createApiRouter());

  app.use((error: Error, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
    logger.error(error);
    response.status(500).json({
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Something went wrong',
    });
  });

  return app;
}
