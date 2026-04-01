import { Router } from 'express';

export function createVerificationRouter() {
  const router = Router();

  router.get('/status', (_request, response) => {
    response.json({
      status: 'pending',
      provider: 'rekognition',
      challengeType: 'pin-selfie',
    });
  });

  return router;
}
