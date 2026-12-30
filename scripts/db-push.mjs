// Applies supabase/migrations to the database in api/.env (SUPABASE_DB_URL).
// Seed data is included ONLY when DEMO_MODE=true, so the real database never gets fake data.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const envFile = 'api/.env';
if (!existsSync(envFile)) {
  console.error(`Missing ${envFile}. Copy api/.env.example and fill it in.`);
  process.exit(1);
}
process.loadEnvFile(envFile);

const dbUrl = process.env.SUPABASE_DB_URL;
if (!dbUrl) {
  console.error('SUPABASE_DB_URL is empty in api/.env.');
  process.exit(1);
}

const withSeed = process.env.DEMO_MODE === 'true';
// Run the CLI entry with node directly (no shell), so special characters
// in the database password are passed as-is.
const cli = 'node_modules/supabase/dist/supabase.js';
const args = [cli, 'db', 'push', `--remote=${dbUrl}`, '--yes'];
if (withSeed) args.push('--include-seed');
if (process.argv.includes('--dry-run')) args.push('--dry-run');

console.log(`Pushing migrations${withSeed ? ' + seed (DEMO_MODE=true)' : ' (no seed)'}...`);
const result = spawnSync(process.execPath, args, { stdio: 'inherit' });
process.exit(result.status ?? 1);
