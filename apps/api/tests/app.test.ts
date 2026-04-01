import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { createApp } from '../src/app';

describe('api scaffold', () => {
  it('responds to the health route', async () => {
    const app = createApp();
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });

  it('serves the timeline stub route', async () => {
    const app = createApp();
    const response = await request(app).get('/api/v1/timeline');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(2);
  });
});
