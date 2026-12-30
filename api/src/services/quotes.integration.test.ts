// Runs against the Supabase database in api/.env (dev/demo project only).
// Skipped when the variables are missing.
import { randomInt } from 'node:crypto';
import { quoteRequestSchema } from '@ldl/shared';
import { createClient } from '@supabase/supabase-js';
import { afterAll, describe, expect, it } from 'vitest';
import { createSupabaseQuoteRepository } from './quotes.js';

const url = process.env.SUPABASE_URL ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';

// Writes to the database: only runs against a demo project (DEMO_MODE=true), never the real one.
const demoDb = process.env.DEMO_MODE === 'true';

describe.skipIf(!demoDb || !url || !serviceKey)('Supabase quote repository (integration)', () => {
  const db = createClient(url, serviceKey, { auth: { persistSession: false } });
  const repo = createSupabaseQuoteRepository(db);
  const phone = `629${String(randomInt(10_000_000, 99_999_999))}`;
  const createdIds: string[] = [];

  afterAll(async () => {
    if (createdIds.length) await db.from('quote_requests').delete().in('id', createdIds);
    await db.from('customers').delete().eq('phone', `55${phone}`);
  });

  const request = (name: string) =>
    quoteRequestSchema.parse({
      name,
      phone,
      serviceId: '00000000-0000-4000-8000-000000000002',
      propertyType: 'Casa',
      areaM2: '95',
      neighborhood: 'Bairro Teste',
      desiredDate: '',
      notes: 'Pedido de teste automatizado',
      consent: true,
    });

  it('knows which services are active', async () => {
    expect(await repo.isActiveService('00000000-0000-4000-8000-000000000002')).toBe(true);
    expect(await repo.isActiveService('00000000-0000-4000-8000-000000000099')).toBe(false);
  });

  it('creates the customer and a new quote request', async () => {
    const consentAt = new Date();
    const { id } = await repo.create(request('Cliente Teste Integração'), consentAt);
    createdIds.push(id);

    const { data, error } = await db
      .from('quote_requests')
      .select('status, property_type, area_m2, consent_at, customers(name, phone)')
      .eq('id', id)
      .single();
    expect(error).toBeNull();
    expect(data).toMatchObject({
      status: 'novo',
      property_type: 'Casa',
      area_m2: 95,
      customers: { name: 'Cliente Teste Integração', phone: `55${phone}` },
    });
    expect(new Date(data!.consent_at).getTime()).toBe(consentAt.getTime());
  });

  it('reuses the customer for the same phone and updates the name', async () => {
    const { id } = await repo.create(request('Cliente Teste Renomeado'), new Date());
    createdIds.push(id);

    const customers = await db.from('customers').select('name').eq('phone', `55${phone}`);
    expect(customers.data).toEqual([{ name: 'Cliente Teste Renomeado' }]);
  });
});
