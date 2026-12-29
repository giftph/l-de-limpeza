import { buildApp } from './app.js';
import { parseEnv } from './lib/env.js';

const env = parseEnv(process.env);
const app = await buildApp(env);

try {
  await app.listen({ host: env.HOST, port: env.PORT });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
