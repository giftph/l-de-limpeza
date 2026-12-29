// Public company data. Keep in sync with CLAUDE.md; do not invent values.
export const company = {
  name: 'L de Limpeza',
  city: 'Senador Canedo, GO',
  whatsappDisplay: '(62) 9 8178-4453',
  whatsappNumber: '5562981784453',
} as const;

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${company.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
