import { z } from 'zod';

// Single source of truth for the public quote request: used by the web form
// (React Hook Form) and by the API route, so both validate the same way.

export const PROPERTY_TYPES = [
  'Casa',
  'Apartamento',
  'Escritório',
  'Loja',
  'Galpão/indústria',
  'Outro',
] as const;

/** Keeps digits only and adds Brazil's country code (55) to local numbers. */
export function normalizePhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  return digits.length === 10 || digits.length === 11 ? `55${digits}` : digits;
}

/** Today's date (YYYY-MM-DD) in Brasília time. */
export function todayInBrasilia(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

const emptyToUndefined = (v: unknown) =>
  v === '' || v === null || (typeof v === 'string' && v.trim() === '') ? undefined : v;

export const quoteRequestSchema = z.object({
  name: z
    .string({ error: 'Informe seu nome' })
    .trim()
    .min(2, 'Informe seu nome')
    .max(120, 'Use no máximo 120 caracteres'),
  // Brazilian mobile or landline with area code, stored as 55 + DDD + number.
  phone: z
    .string({ error: 'Informe seu WhatsApp com DDD' })
    .transform(normalizePhone)
    .pipe(z.string().regex(/^55[1-9]{2}9?\d{8}$/, 'Informe um WhatsApp válido com DDD')),
  serviceId: z.uuid({ error: 'Escolha um serviço' }),
  propertyType: z.enum(PROPERTY_TYPES, { error: 'Escolha o tipo de imóvel' }),
  areaM2: z.preprocess(
    (v) => {
      const value = emptyToUndefined(v);
      return typeof value === 'string' ? Number(value.replace(',', '.')) : value;
    },
    z
      .number({ error: 'Informe a área em números' })
      .positive('A área precisa ser maior que zero')
      .max(100_000, 'Confira a área informada')
      .optional(),
  ),
  neighborhood: z
    .string({ error: 'Informe o bairro' })
    .trim()
    .min(2, 'Informe o bairro')
    .max(120, 'Use no máximo 120 caracteres'),
  desiredDate: z.preprocess(
    emptyToUndefined,
    z.iso
      .date({ error: 'Informe uma data válida' })
      .refine((d) => d >= todayInBrasilia(), 'Escolha hoje ou uma data futura')
      .optional(),
  ),
  notes: z.preprocess(
    emptyToUndefined,
    z.string().trim().max(2000, 'Use no máximo 2000 caracteres').optional(),
  ),
  consent: z.literal(true, { error: 'É preciso aceitar para enviar o pedido' }),
  // Honeypot: real people never see or fill this field.
  website: z.string().optional(),
});

export type QuoteRequestInput = z.input<typeof quoteRequestSchema>;
export type QuoteRequest = z.output<typeof quoteRequestSchema>;

/** Field errors keyed by field name, first message only. */
export type QuoteFieldErrors = Partial<Record<keyof QuoteRequest, string>>;
