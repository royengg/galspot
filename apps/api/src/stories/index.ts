import { Router } from 'express';

import { demoStories } from '../lib/demo-data';

export function createStoriesRouter() {
  const router = Router();

  router.get('/', (_request, response) => {
    response.json(demoStories);
  });

  return router;
}
