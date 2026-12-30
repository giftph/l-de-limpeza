import type { QuoteRequest } from '@ldl/shared';
import type { SupabaseClient } from '@supabase/supabase-js';

// Data access for public quote requests. The route depends on this interface,
// so tests can pass an in-memory fake instead of a real database.
export interface QuoteRepository {
  isActiveService(serviceId: string): Promise<boolean>;
  create(request: QuoteRequest, consentAt: Date): Promise<{ id: string }>;
}

export function createSupabaseQuoteRepository(db: SupabaseClient): QuoteRepository {
  return {
    async isActiveService(serviceId) {
      const { data, error } = await db
        .from('services')
        .select('id')
        .eq('id', serviceId)
        .eq('active', true)
        .maybeSingle();
      if (error) throw error;
      return data !== null;
    },

    async create(request, consentAt) {
      // Phone is unique: a returning customer is updated instead of duplicated.
      const customer = await db
        .from('customers')
        .upsert(
          { name: request.name, phone: request.phone, neighborhood: request.neighborhood },
          { onConflict: 'phone' },
        )
        .select('id')
        .single();
      if (customer.error) throw customer.error;

      const quote = await db
        .from('quote_requests')
        .insert({
          customer_id: customer.data.id,
          service_id: request.serviceId,
          property_type: request.propertyType,
          area_m2: request.areaM2 ?? null,
          desired_date: request.desiredDate ?? null,
          notes: request.notes ?? null,
          consent_at: consentAt.toISOString(),
          status: 'novo',
        })
        .select('id')
        .single();
      if (quote.error) throw quote.error;

      return { id: quote.data.id };
    },
  };
}
