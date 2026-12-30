import { describe, expect, it } from 'vitest';
import { buildApp } from '../app.js';
import { parseEnv } from '../lib/env.js';
import { ACTIVE_SERVICE_ID, createFakeQuotes } from '../test/fakes.js';

const validBody = {
  name: 'Maria Teste',
  phone: '(62) 9 8888-7777',
  serviceId: ACTIVE_SERVICE_ID,
  propertyType: 'Apartamento',
  areaM2: '70',
  neighborhood: 'Centro',
  desiredDate: '',
  notes: 'Tem varanda.',
  consent: true,
  website: '',
};

async function setup(options?: { failOnCreate?: boolean }) {
  const fake = createFakeQuotes(options);
  const app = await buildApp(parseEnv({ NODE_ENV: 'test' }), { quotes: fake.repo });
  const post = (payload: object, ip = '10.0.0.1') =>
    app.inject({ method: 'POST', url: '/public/quote-requests', payload, remoteAddress: ip });
  return { app, fake, post };
}

describe('POST /public/quote-requests', () => {
  it('saves a valid request and returns its id', async () => {
    const { app, fake, post } = await setup();
    const response = await post(validBody);

    expect(response.statusCode).toBe(201);
    expect(response.json()).toEqual({ id: 'fake-1' });
    expect(fake.saved).toHaveLength(1);
    expect(fake.saved[0]!.request).toMatchObject({
      phone: '5562988887777',
      areaM2: 70,
      consent: true,
    });
    expect(fake.saved[0]!.consentAt).toBeInstanceOf(Date);
    await app.close();
  });

  it('returns field errors for invalid data', async () => {
    const { app, fake, post } = await setup();
    const response = await post({ ...validBody, name: '', phone: '123', consent: false });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toEqual({
      error: 'validation',
      fields: {
        name: 'Informe seu nome',
        phone: 'Informe um WhatsApp válido com DDD',
        consent: 'É preciso aceitar para enviar o pedido',
      },
    });
    expect(fake.saved).toHaveLength(0);
    await app.close();
  });

  it('rejects an unknown or inactive service', async () => {
    const { app, post } = await setup();
    const response = await post({
      ...validBody,
      serviceId: '00000000-0000-4000-8000-000000000099',
    });

    expect(response.statusCode).toBe(400);
    expect(response.json().fields).toEqual({ serviceId: 'Escolha um serviço' });
    await app.close();
  });

  it('pretends success but saves nothing when the honeypot is filled', async () => {
    const { app, fake, post } = await setup();
    const response = await post({ ...validBody, website: 'http://spam.example' });

    expect(response.statusCode).toBe(201);
    expect(fake.saved).toHaveLength(0);
    await app.close();
  });

  it('limits each IP to 5 requests per hour', async () => {
    const { app, post } = await setup();
    for (let i = 0; i < 5; i++) {
      expect((await post(validBody, '10.0.0.9')).statusCode).toBe(201);
    }
    const blocked = await post(validBody, '10.0.0.9');
    expect(blocked.statusCode).toBe(429);
    expect(blocked.json().error).toBe('rate_limit');

    // Another visitor is not affected.
    expect((await post(validBody, '10.0.0.10')).statusCode).toBe(201);
    await app.close();
  });

  it('hides database errors behind a generic message', async () => {
    const { app, post } = await setup({ failOnCreate: true });
    const response = await post(validBody);

    expect(response.statusCode).toBe(500);
    expect(response.json()).toEqual({ error: 'server', message: 'Não foi possível enviar agora.' });
    await app.close();
  });

  it('rejects oversized bodies', async () => {
    const { app, post } = await setup();
    const response = await post({ ...validBody, notes: 'x'.repeat(20_000) });
    expect(response.statusCode).toBe(413);
    await app.close();
  });
});
