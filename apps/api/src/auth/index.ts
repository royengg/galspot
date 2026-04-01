import { Router } from 'express';

export function createAuthRouter() {
  const router = Router();

  router.get('/session', (_request, response) => {
    response.json({
      status: 'placeholder',
      strategy: 'email-otp',
    });
  });

  return router;
}
