import type { QuoteRequest } from '@ldl/shared';
import { describe, expect, it } from 'vitest';
import { buildQuoteWhatsappMessage, protocolFromId } from './quoteMessage';

const request: QuoteRequest = {
  name: 'Maria Teste',
  phone: '5562988887777',
  serviceId: '00000000-0000-4000-8000-000000000002',
  propertyType: 'Casa',
  areaM2: 85.5,
  neighborhood: 'Centro',
  desiredDate: '2027-02-10',
  notes: 'Tem dois andares.',
  consent: true,
};

describe('buildQuoteWhatsappMessage', () => {
  it('includes every detail of the request', () => {
    expect(buildQuoteWhatsappMessage(request, 'abcd1234-0000-4000-8000-000000000000')).toBe(
      [
        'Olá! Acabei de pedir um orçamento pelo site.',
        '',
        'Pedido: ABCD1234',
        'Nome: Maria Teste',
        'WhatsApp: (62) 9 8888-7777',
        'Serviço: Limpeza pós obra',
        'Imóvel: Casa, 85,5 m²',
        'Bairro: Centro',
        'Data desejada: 10/02/2027',
        'Observações: Tem dois andares.',
      ].join('\n'),
    );
  });

  it('leaves out optional fields that were not filled', () => {
    const message = buildQuoteWhatsappMessage(
      { ...request, areaM2: undefined, desiredDate: undefined, notes: undefined },
      'abcd1234',
    );
    expect(message).toContain('Imóvel: Casa\n');
    expect(message).not.toContain('Data desejada');
    expect(message).not.toContain('Observações');
  });

  it('formats landlines too', () => {
    expect(buildQuoteWhatsappMessage({ ...request, phone: '556233334444' }, 'x')).toContain(
      'WhatsApp: (62) 3333-4444',
    );
  });
});

describe('protocolFromId', () => {
  it('uses the first 8 characters in upper case', () => {
    expect(protocolFromId('abcd1234-0000')).toBe('ABCD1234');
  });
});
