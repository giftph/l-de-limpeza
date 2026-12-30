import { describe, expect, it } from 'vitest';
import { buildApp } from './app.js';
import { parseEnv } from './lib/env.js';
import { createFakeQuotes } from './test/fakes.js';

const testEnv = (extra: Record<string, string> = {}) => parseEnv({ NODE_ENV: 'test', ...extra });

describe('GET /health', () => {
  it('returns ok', async () => {
    const app = await buildApp(testEnv(), { quotes: createFakeQuotes().repo });
    const response = await app.inject({ method: 'GET', url: '/health' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'ok' });
    await app.close();
  });

  it('allows only the configured CORS origin', async () => {
    const app = await buildApp(testEnv({ CORS_ORIGIN: 'https://site.example' }), {
      quotes: createFakeQuotes().repo,
    });
    const response = await app.inject({
      method: 'GET',
      url: '/health',
      headers: { origin: 'https://site.example' },
    });

    expect(response.headers['access-control-allow-origin']).toBe('https://site.example');
    await app.close();
  });

  it('allows every origin in a comma-separated list and nothing else', async () => {
    const app = await buildApp(
      testEnv({ CORS_ORIGIN: 'https://ldelimpeza.com.br, https://www.ldelimpeza.com.br/' }),
      { quotes: createFakeQuotes().repo },
    );
    const from = (origin: string) =>
      app.inject({ method: 'GET', url: '/health', headers: { origin } });

    for (const origin of ['https://ldelimpeza.com.br', 'https://www.ldelimpeza.com.br']) {
      expect((await from(origin)).headers['access-control-allow-origin']).toBe(origin);
    }
    expect((await from('https://evil.example')).headers['access-control-allow-origin']).toBe(
      undefined,
    );
    await app.close();
  });
});

describe('parseEnv', () => {
  it('applies defaults', () => {
    expect(testEnv()).toMatchObject({ PORT: 3333, DEMO_MODE: false });
  });

  it('rejects an invalid CORS origin', () => {
    expect(() => testEnv({ CORS_ORIGIN: 'https://ok.example,not-a-url' })).toThrow(
      /Invalid environment variables/,
    );
  });

  it('rejects an invalid port', () => {
    expect(() => testEnv({ PORT: 'abc' })).toThrow(/Invalid environment variables/);
  });

  it('requires Supabase outside tests', () => {
    expect(() => parseEnv({ NODE_ENV: 'production' })).toThrow(/SUPABASE_URL/);
  });
});
