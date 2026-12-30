// Integration tests against the Supabase database in api/.env.
// Skipped when SUPABASE_* vars are missing, so `npm test` works anywhere.
// Run only against the dev/demo project: they create and delete test rows and users.
import { randomInt, randomUUID } from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const url = process.env.SUPABASE_URL ?? '';
const anonKey = process.env.SUPABASE_ANON_KEY ?? '';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';
// Integration tests write to the database: they only run against a demo project
// (DEMO_MODE=true in api/.env), never against the real one.
const demoDb = process.env.DEMO_MODE === 'true';
const configured = demoDb && Boolean(url && anonKey && serviceKey);

const TABLES = [
  'profiles',
  'services',
  'customers',
  'quote_requests',
  'quote_items',
  'teams',
  'appointments',
] as const;

const noSession = { auth: { persistSession: false, autoRefreshToken: false } };

function fakePhone(): string {
  return `55629${String(randomInt(10_000_000, 99_999_999))}`;
}

describe.skipIf(!configured)('database (integration)', () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  const userIds: string[] = [];
  const ids = { teamA: '', teamB: '', customer: '', request: '' };

  async function createUser(role: 'staff' | 'demo' | null): Promise<SupabaseClient> {
    const email = `test-${randomUUID()}@example.com`;
    const password = `${randomUUID()}Aa1!`;
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error) throw error;
    userIds.push(data.user.id);

    if (role) {
      const { error: profileError } = await admin
        .from('profiles')
        .insert({ user_id: data.user.id, name: `Teste ${role}`, role });
      if (profileError) throw profileError;
    }

    const client = createClient(url, anonKey, noSession);
    const { error: signInError } = await client.auth.signInWithPassword({ email, password });
    if (signInError) throw signInError;
    return client;
  }

  async function insertAppointment(
    teamId: string,
    startHour: number,
    endHour: number,
    status = 'agendado',
  ) {
    const day = '2030-01-15';
    const pad = (h: number) => String(h).padStart(2, '0');
    return admin
      .from('appointments')
      .insert({
        request_id: ids.request,
        team_id: teamId,
        starts_at: `${day}T${pad(startHour)}:00:00-03:00`,
        ends_at: `${day}T${pad(endHour)}:00:00-03:00`,
        status,
      })
      .select('id')
      .single();
  }

  beforeAll(async () => {
    admin = createClient(url, serviceKey, noSession);
    anon = createClient(url, anonKey, noSession);

    const suffix = randomUUID().slice(0, 8);
    const teams = await admin
      .from('teams')
      .insert([{ name: `Teste A ${suffix}` }, { name: `Teste B ${suffix}` }])
      .select('id');
    if (teams.error) throw teams.error;
    ids.teamA = teams.data[0]!.id;
    ids.teamB = teams.data[1]!.id;

    const customer = await admin
      .from('customers')
      .insert({ name: 'Cliente Teste', phone: fakePhone() })
      .select('id')
      .single();
    if (customer.error) throw customer.error;
    ids.customer = customer.data.id;

    const service = await admin.from('services').select('id').limit(1).single();
    if (service.error) throw service.error;

    const request = await admin
      .from('quote_requests')
      .insert({
        customer_id: ids.customer,
        service_id: service.data.id,
        property_type: 'Casa',
        consent_at: new Date().toISOString(),
      })
      .select('id')
      .single();
    if (request.error) throw request.error;
    ids.request = request.data.id;
  });

  afterAll(async () => {
    if (!admin) return;
    if (ids.request) {
      await admin.from('appointments').delete().eq('request_id', ids.request);
      await admin.from('quote_requests').delete().eq('id', ids.request);
    }
    if (ids.customer) await admin.from('customers').delete().eq('id', ids.customer);
    await admin.from('teams').delete().in('id', [ids.teamA, ids.teamB].filter(Boolean));
    for (const id of userIds) await admin.auth.admin.deleteUser(id);
  });

  describe('anonymous visitor', () => {
    it.each(TABLES)('cannot read %s', async (table) => {
      const { data, error } = await anon.from(table).select('id').limit(1);
      expect(data).toBeNull();
      expect(error?.code).toBe('42501');
    });

    it('cannot insert a customer', async () => {
      const { error } = await anon.from('customers').insert({ name: 'X', phone: fakePhone() });
      expect(error?.code).toBe('42501');
    });
  });

  describe('appointment conflicts', () => {
    it('rejects an overlapping slot for the same team', async () => {
      const first = await insertAppointment(ids.teamA, 8, 10);
      expect(first.error).toBeNull();

      const overlap = await insertAppointment(ids.teamA, 9, 11);
      expect(overlap.error?.code).toBe('23P01');
    });

    it('accepts a slot that starts when the previous one ends', async () => {
      const { error } = await insertAppointment(ids.teamA, 10, 12);
      expect(error).toBeNull();
    });

    it('accepts the same slot for another team', async () => {
      const { error } = await insertAppointment(ids.teamB, 8, 10);
      expect(error).toBeNull();
    });

    it('ignores cancelled appointments', async () => {
      const cancelled = await insertAppointment(ids.teamA, 14, 16, 'cancelado');
      expect(cancelled.error).toBeNull();

      const { error } = await insertAppointment(ids.teamA, 14, 16);
      expect(error).toBeNull();
    });

    it('rejects an end before the start', async () => {
      const { error } = await insertAppointment(ids.teamB, 12, 11);
      expect(error?.code).toBe('23514');
    });
  });

  describe('customers', () => {
    it('rejects a formatted phone', async () => {
      const { error } = await admin
        .from('customers')
        .insert({ name: 'X', phone: '(62) 9 0000-0000' });
      expect(error?.code).toBe('23514');
    });

    it('rejects a duplicated phone', async () => {
      const existing = await admin
        .from('customers')
        .select('phone')
        .eq('id', ids.customer)
        .single();
      const { error } = await admin
        .from('customers')
        .insert({ name: 'X', phone: existing.data?.phone });
      expect(error?.code).toBe('23505');
    });
  });

  describe('logged-in users', () => {
    it('staff reads business data', async () => {
      const staff = await createUser('staff');
      const { data, error } = await staff.from('customers').select('id').eq('id', ids.customer);
      expect(error).toBeNull();
      expect(data).toHaveLength(1);
    });

    it('staff cannot promote itself to admin', async () => {
      const staff = await createUser('staff');
      const userId = userIds.at(-1)!;
      await staff.from('profiles').update({ role: 'admin' }).eq('user_id', userId);

      const { data } = await admin.from('profiles').select('role').eq('user_id', userId).single();
      expect(data?.role).toBe('staff');
    });

    it('demo reads but cannot write', async () => {
      const demo = await createUser('demo');
      const read = await demo.from('quote_requests').select('id').eq('id', ids.request);
      expect(read.data).toHaveLength(1);

      const write = await demo.from('teams').insert({ name: `Demo ${randomUUID()}` });
      expect(write.error?.code).toBe('42501');
    });

    it('user without profile sees nothing', async () => {
      const nobody = await createUser(null);
      const { data, error } = await nobody.from('customers').select('id');
      expect(error).toBeNull();
      expect(data).toEqual([]);
    });
  });
});
