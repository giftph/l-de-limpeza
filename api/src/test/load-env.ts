import { existsSync } from 'node:fs';

// Loads api/.env for integration tests when it exists (vitest runs from api/).
if (existsSync('.env')) process.loadEnvFile('.env');
