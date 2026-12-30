// Public company data. Keep in sync with CLAUDE.md; do not invent values.
export const company = {
  name: 'L de Limpeza',
  cnpj: '18.111.733/0001-69',
  // Headquarters (legal address, privacy policy, footer).
  city: 'Senador Canedo, GO',
  // Where the company works: use this in marketing copy.
  serviceArea: 'Goiânia e região',
  whatsappDisplay: '(62) 9 8178-4453',
  whatsappNumber: '5562981784453',
  // Same number, for phone calls (tel: link).
  phoneHref: 'tel:+5562981784453',
  hours: [
    // No Saturday service (confirmed 30/12/2026).
    { days: 'Segunda a sexta', time: '08:00 às 18:00' },
  ],
} as const;

export const defaultWhatsappMessage = 'Olá! Gostaria de um orçamento de limpeza.';

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${company.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
