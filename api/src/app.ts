import cors from '@fastify/cors';
import Fastify from 'fastify';
import type { Env } from './lib/env.js';
import { healthRoutes } from './routes/health.js';

// Builds the app without listening, so tests can use app.inject().
export async function buildApp(env: Env) {
  const app = Fastify({ logger: env.NODE_ENV !== 'test' });

  await app.register(cors, { origin: env.CORS_ORIGIN });
  await app.register(healthRoutes);

  return app;
}
