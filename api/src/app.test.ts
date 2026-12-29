import { describe, expect, it } from 'vitest';
import { buildApp } from './app.js';
import { parseEnv } from './lib/env.js';

describe('GET /health', () => {
  it('returns ok', async () => {
    const app = await buildApp(parseEnv({ NODE_ENV: 'test' }));
    const response = await app.inject({ method: 'GET', url: '/health' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'ok' });
    await app.close();
  });

  it('allows only the configured CORS origin', async () => {
    const app = await buildApp(parseEnv({ NODE_ENV: 'test', CORS_ORIGIN: 'https://site.example' }));
    const response = await app.inject({
      method: 'GET',
      url: '/health',
      headers: { origin: 'https://site.example' },
    });

    expect(response.headers['access-control-allow-origin']).toBe('https://site.example');
    await app.close();
  });
});

describe('parseEnv', () => {
  it('applies defaults', () => {
    expect(parseEnv({})).toMatchObject({ PORT: 3333, NODE_ENV: 'development' });
  });

  it('rejects an invalid port', () => {
    expect(() => parseEnv({ PORT: 'abc' })).toThrow(/Invalid environment variables/);
  });
});
