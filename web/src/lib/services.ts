// Public service list. Ids match supabase/seed.sql so the quote form (step 4)
// can send service_id without the public site reading the database.
export const services = [
  {
    id: '00000000-0000-4000-8000-000000000001',
    name: 'Limpeza pré e pós mudança',
    description: 'Imóvel limpo antes de você entrar ou depois que você sair.',
  },
  {
    id: '00000000-0000-4000-8000-000000000002',
    name: 'Limpeza pós obra',
    description: 'Remoção de poeira, respingos e resíduos depois da obra ou reforma.',
  },
  {
    id: '00000000-0000-4000-8000-000000000003',
    name: 'Limpeza comercial e residencial',
    description: 'Casas, apartamentos, lojas e outros espaços.',
  },
  {
    id: '00000000-0000-4000-8000-000000000004',
    name: 'Limpeza comercial diária ou mensal',
    description: 'Contrato recorrente para manter a empresa sempre limpa.',
  },
  {
    id: '00000000-0000-4000-8000-000000000005',
    name: 'Limpeza de eventos',
    description: 'Antes, durante e depois do seu evento.',
  },
  {
    id: '00000000-0000-4000-8000-000000000006',
    name: 'Limpeza de escritórios',
    description: 'Escritórios e locais de trabalho prontos para o dia.',
  },
] as const;

export type Service = (typeof services)[number];
