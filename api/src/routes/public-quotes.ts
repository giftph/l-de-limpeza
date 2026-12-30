import { randomUUID } from 'node:crypto';
import { quoteRequestSchema, type QuoteFieldErrors } from '@ldl/shared';
import type { FastifyPluginAsync } from 'fastify';
import type { QuoteRepository } from '../services/quotes.js';

type Options = { quotes: QuoteRepository };

export const publicQuoteRoutes: FastifyPluginAsync<Options> = async (app, { quotes }) => {
  app.post(
    '/public/quote-requests',
    {
      bodyLimit: 16 * 1024,
      config: { rateLimit: { max: 5, timeWindow: '1 hour' } },
    },
    async (request, reply) => {
      const body = (request.body ?? {}) as Record<string, unknown>;

      // Honeypot filled: pretend it worked so bots learn nothing, but save nothing.
      if (typeof body.website === 'string' && body.website.trim() !== '') {
        request.log.warn('honeypot filled, request ignored');
        return reply.code(201).send({ id: randomUUID() });
      }

      const parsed = quoteRequestSchema.safeParse(body);
      if (!parsed.success) {
        const fields: QuoteFieldErrors = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path[0] as keyof QuoteFieldErrors | undefined;
          if (key && !fields[key]) fields[key] = issue.message;
        }
        return reply.code(400).send({ error: 'validation', fields });
      }

      if (!(await quotes.isActiveService(parsed.data.serviceId))) {
        return reply
          .code(400)
          .send({ error: 'validation', fields: { serviceId: 'Escolha um serviço' } });
      }

      const { id } = await quotes.create(parsed.data, new Date());
      return reply.code(201).send({ id });
    },
  );
};
