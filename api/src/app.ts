import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import Fastify from 'fastify';
import type { Env } from './lib/env.js';
import { healthRoutes } from './routes/health.js';
import { publicQuoteRoutes } from './routes/public-quotes.js';
import type { QuoteRepository } from './services/quotes.js';

export type AppDeps = { quotes: QuoteRepository };

// Builds the app without listening, so tests can use app.inject() with fake deps.
export async function buildApp(env: Env, deps: AppDeps) {
  const app = Fastify({
    logger: env.NODE_ENV !== 'test',
    // Behind Render/Railway's proxy the client IP comes in X-Forwarded-For (rate limit).
    trustProxy: env.NODE_ENV === 'production',
  });

  await app.register(cors, { origin: env.CORS_ORIGIN });
  // Off by default; each route opts in with config.rateLimit.
  await app.register(rateLimit, { global: false });

  // Generic message to clients; details stay in the server log.
  app.setErrorHandler((error, request, reply) => {
    const status = (error as { statusCode?: number }).statusCode ?? 500;
    if (status === 429) {
      return reply
        .code(429)
        .send({ error: 'rate_limit', message: 'Muitos pedidos seguidos. Tente mais tarde.' });
    }
    if (status < 500) return reply.code(status).send({ error: 'bad_request' });
    request.log.error(error);
    return reply.code(500).send({ error: 'server', message: 'Não foi possível enviar agora.' });
  });

  await app.register(healthRoutes);
  await app.register(publicQuoteRoutes, { quotes: deps.quotes });

  return app;
}
