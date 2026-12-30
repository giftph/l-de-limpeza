import type { QuoteRequest } from '@ldl/shared';
import { services } from './services';

/** Short, readable order number shown to the customer and sent to the company. */
export function protocolFromId(id: string): string {
  return id.slice(0, 8).toUpperCase();
}

function formatDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

function formatPhone(digits: string): string {
  const local = digits.startsWith('55') ? digits.slice(2) : digits;
  const ddd = local.slice(0, 2);
  const rest = local.slice(2);
  return rest.length === 9
    ? `(${ddd}) ${rest[0]} ${rest.slice(1, 5)}-${rest.slice(5)}`
    : `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`;
}

/**
 * WhatsApp message with the whole request, sent by the customer to the company
 * right after the form is saved. Until the admin panel exists, this is how the
 * company is told about new requests.
 */
export function buildQuoteWhatsappMessage(request: QuoteRequest, id: string): string {
  const service = services.find((s) => s.id === request.serviceId)?.name ?? 'Serviço';
  const property = request.areaM2
    ? `${request.propertyType}, ${String(request.areaM2).replace('.', ',')} m²`
    : request.propertyType;

  const lines = [
    'Olá! Acabei de pedir um orçamento pelo site.',
    '',
    `Pedido: ${protocolFromId(id)}`,
    `Nome: ${request.name}`,
    `WhatsApp: ${formatPhone(request.phone)}`,
    `Serviço: ${service}`,
    `Imóvel: ${property}`,
    `Bairro: ${request.neighborhood}`,
  ];
  if (request.desiredDate) lines.push(`Data desejada: ${formatDate(request.desiredDate)}`);
  if (request.notes) lines.push(`Observações: ${request.notes}`);
  return lines.join('\n');
}
