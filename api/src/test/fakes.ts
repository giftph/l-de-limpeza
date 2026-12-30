import type { QuoteRequest } from '@ldl/shared';
import type { QuoteRepository } from '../services/quotes.js';

export const ACTIVE_SERVICE_ID = '00000000-0000-4000-8000-000000000002';

/** In-memory QuoteRepository for route tests. */
export function createFakeQuotes(options: { failOnCreate?: boolean } = {}) {
  const saved: { request: QuoteRequest; consentAt: Date }[] = [];
  const repo: QuoteRepository = {
    async isActiveService(id) {
      return id === ACTIVE_SERVICE_ID;
    },
    async create(request, consentAt) {
      if (options.failOnCreate) throw new Error('db down');
      saved.push({ request, consentAt });
      return { id: `fake-${saved.length}` };
    },
  };
  return { repo, saved };
}
