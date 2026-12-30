import { describe, expect, it } from 'vitest';
import { normalizePhone, quoteRequestSchema, todayInBrasilia } from './quote.js';

const valid = {
  name: 'Maria Teste',
  phone: '(62) 9 8888-7777',
  serviceId: '00000000-0000-4000-8000-000000000002',
  propertyType: 'Casa',
  areaM2: '120',
  neighborhood: 'Centro',
  desiredDate: '',
  notes: '',
  consent: true,
  website: '',
};

function errorFor(input: object, field: string) {
  const result = quoteRequestSchema.safeParse(input);
  if (result.success) return undefined;
  return result.error.issues.find((i) => i.path[0] === field)?.message;
}

describe('normalizePhone', () => {
  it('adds the country code to local numbers', () => {
    expect(normalizePhone('(62) 9 8888-7777')).toBe('5562988887777');
    expect(normalizePhone('62 3333-4444')).toBe('556233334444');
  });

  it('keeps numbers that already have 55', () => {
    expect(normalizePhone('+55 62 98888-7777')).toBe('5562988887777');
  });
});

describe('quoteRequestSchema', () => {
  it('accepts a valid request and normalizes it', () => {
    const data = quoteRequestSchema.parse(valid);
    expect(data).toMatchObject({
      phone: '5562988887777',
      areaM2: 120,
      desiredDate: undefined,
      notes: undefined,
      consent: true,
    });
  });

  it('accepts a comma as decimal separator in the area', () => {
    expect(quoteRequestSchema.parse({ ...valid, areaM2: '85,5' }).areaM2).toBe(85.5);
  });

  it('requires name, neighborhood, service and property type', () => {
    expect(errorFor({ ...valid, name: ' ' }, 'name')).toBe('Informe seu nome');
    expect(errorFor({ ...valid, neighborhood: '' }, 'neighborhood')).toBe('Informe o bairro');
    expect(errorFor({ ...valid, serviceId: '' }, 'serviceId')).toBe('Escolha um serviço');
    expect(errorFor({ ...valid, propertyType: '' }, 'propertyType')).toBe(
      'Escolha o tipo de imóvel',
    );
  });

  it('rejects an invalid phone', () => {
    expect(errorFor({ ...valid, phone: '9888' }, 'phone')).toBe(
      'Informe um WhatsApp válido com DDD',
    );
  });

  it('rejects a past date and accepts today', () => {
    expect(errorFor({ ...valid, desiredDate: '2020-01-01' }, 'desiredDate')).toBe(
      'Escolha hoje ou uma data futura',
    );
    expect(quoteRequestSchema.safeParse({ ...valid, desiredDate: todayInBrasilia() }).success).toBe(
      true,
    );
  });

  it('requires consent', () => {
    expect(errorFor({ ...valid, consent: false }, 'consent')).toBe(
      'É preciso aceitar para enviar o pedido',
    );
  });

  it('rejects a non-numeric area', () => {
    expect(errorFor({ ...valid, areaM2: 'abc' }, 'areaM2')).toBe('Informe a área em números');
  });
});
