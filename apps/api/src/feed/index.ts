import { Router } from 'express';

import { demoTimelinePosts } from '../lib/demo-data';

export function createFeedRouter() {
  const router = Router();

  router.get('/', (_request, response) => {
    response.json(
      demoTimelinePosts.map((post) => ({
        ...post,
        surface: 'following-feed',
      })),
    );
  });

  return router;
}
