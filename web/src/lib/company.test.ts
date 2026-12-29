import { describe, expect, it } from 'vitest';
import { whatsappUrl } from './company';

describe('whatsappUrl', () => {
  it('returns the base link without a message', () => {
    expect(whatsappUrl()).toBe('https://wa.me/5562981784453');
  });

  it('encodes the message', () => {
    expect(whatsappUrl('Olá, quero um orçamento')).toBe(
      'https://wa.me/5562981784453?text=Ol%C3%A1%2C%20quero%20um%20or%C3%A7amento',
    );
  });
});
