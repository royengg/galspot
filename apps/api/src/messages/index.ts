import { Router } from 'express';

import { demoConversations } from '../lib/demo-data';

export function createMessagesRouter() {
  const router = Router();

  router.get('/conversations', (_request, response) => {
    response.json(demoConversations);
  });

  return router;
}
