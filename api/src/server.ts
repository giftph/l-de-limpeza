import { createClient } from '@supabase/supabase-js';
import { buildApp } from './app.js';
import { parseEnv } from './lib/env.js';
import { createSupabaseQuoteRepository } from './services/quotes.js';

const env = parseEnv(process.env);

// parseEnv guarantees both values outside tests.
const db = createClient(env.SUPABASE_URL!, env.SUPABASE_SERVICE_ROLE_KEY!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const app = await buildApp(env, { quotes: createSupabaseQuoteRepository(db) });

try {
  await app.listen({ host: env.HOST, port: env.PORT });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
