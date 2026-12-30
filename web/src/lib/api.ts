import type { QuoteFieldErrors, QuoteRequest } from '@ldl/shared';

const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3333';

export type SubmitQuoteResult =
  | { ok: true; id: string }
  | { ok: false; kind: 'validation'; fields: QuoteFieldErrors }
  | { ok: false; kind: 'rate_limit' | 'server' | 'network' };

export async function submitQuote(data: QuoteRequest): Promise<SubmitQuoteResult> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/public/quote-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch {
    return { ok: false, kind: 'network' };
  }

  const body = (await response.json().catch(() => ({}))) as {
    id?: string;
    fields?: QuoteFieldErrors;
  };

  if (response.status === 201 && body.id) return { ok: true, id: body.id };
  if (response.status === 400 && body.fields) {
    return { ok: false, kind: 'validation', fields: body.fields };
  }
  if (response.status === 429) return { ok: false, kind: 'rate_limit' };
  return { ok: false, kind: 'server' };
}
