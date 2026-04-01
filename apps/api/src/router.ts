import { Router } from 'express';

import { API_PREFIX, APP_NAME } from '@galspot/config';

import { createAuthRouter } from './auth';
import { createFeedRouter } from './feed';
import { createMessagesRouter } from './messages';
import { createStoriesRouter } from './stories';
import { createTimelineRouter } from './timeline';
import { createVerificationRouter } from './verification';

export function createApiRouter() {
  const router = Router();
  const v1 = Router();

  v1.get('/meta', (_request, response) => {
    response.json({
      name: `${APP_NAME} API`,
      version: '0.0.0',
      environment: process.env.NODE_ENV ?? 'development',
    });
  });

  v1.use('/auth', createAuthRouter());
  v1.use('/verification', createVerificationRouter());
  v1.use('/timeline', createTimelineRouter());
  v1.use('/feed', createFeedRouter());
  v1.use('/stories', createStoriesRouter());
  v1.use('/messages', createMessagesRouter());

  router.use(API_PREFIX, v1);

  return router;
}
