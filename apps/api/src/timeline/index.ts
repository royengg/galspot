import { Router } from 'express';

import { demoTimelinePosts } from '../lib/demo-data';

export function createTimelineRouter() {
  const router = Router();

  router.get('/', (_request, response) => {
    response.json(demoTimelinePosts);
  });

  return router;
}
