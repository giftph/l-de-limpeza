// Public service list. Ids match supabase/seed.sql so the quote form (step 4)
// can send service_id without the public site reading the database.
//
// TODO: confirm with the company before the real deploy.
// `includes` and `idealFor` are a DRAFT with common items for each kind of
// cleaning, written for the portfolio. Do not add prices, numbers, products or
// certifications here unless the company provides them.
export type Service = {
  id: string;
  slug: string;
  name: string;
  description: string;
  tagline: string;
  includes: string[];
  idealFor: string[];
};

export const services: Service[] = [
  {
    id: '00000000-0000-4000-8000-000000000001',
    slug: 'limpeza-pre-e-pos-mudanca',
    name: 'Limpeza pré e pós mudança',
    description: 'Imóvel limpo antes de você entrar ou depois que você sair.',
    tagline:
      'Chegue na casa nova com tudo pronto para usar, ou entregue o imóvel antigo limpo e sem dor de cabeça.',
    includes: [
      'Pisos, rodapés e cantos',
      'Banheiros completos: box, louças e azulejos',
      'Cozinha: bancadas, pia e revestimentos',
      'Armários vazios por dentro e por fora',
      'Janelas, vidros e portas',
      'Tomadas, interruptores e maçanetas',
    ],
    idealFor: [
      'Quem vai se mudar para um imóvel novo ou usado',
      'Quem precisa entregar um imóvel alugado',
      'Proprietários e imobiliárias entre um inquilino e outro',
    ],
  },
  {
    id: '00000000-0000-4000-8000-000000000002',
    slug: 'limpeza-pos-obra',
    name: 'Limpeza pós obra',
    description: 'Remoção de poeira, respingos e resíduos depois da obra ou reforma.',
    tagline:
      'A obra acabou, a poeira ficou. A gente tira o pó fino, os respingos e deixa o espaço pronto para morar ou trabalhar.',
    includes: [
      'Remoção da poeira fina em todos os ambientes',
      'Retirada de respingos de tinta, massa e cimento',
      'Vidros, janelas e esquadrias',
      'Pisos e revestimentos',
      'Banheiros e cozinha prontos para uso',
      'Recolhimento dos resíduos leves da limpeza',
    ],
    idealFor: [
      'Casas e apartamentos depois de reforma',
      'Imóveis recém-entregues pela construtora',
      'Lojas e salas comerciais depois da obra',
    ],
  },
  {
    id: '00000000-0000-4000-8000-000000000003',
    slug: 'limpeza-comercial-e-residencial',
    name: 'Limpeza comercial e residencial',
    description: 'Casas, apartamentos, lojas e outros espaços.',
    tagline:
      'Limpeza completa quando você precisar, para a sua casa ou para o seu negócio receber bem.',
    includes: [
      'Varrição e lavagem de pisos',
      'Móveis e superfícies sem pó',
      'Banheiros e cozinha higienizados',
      'Vidros e espelhos',
      'Retirada do lixo',
      'Organização leve dos ambientes',
    ],
    idealFor: ['Casas e apartamentos', 'Lojas e consultórios', 'Salas comerciais'],
  },
  {
    id: '00000000-0000-4000-8000-000000000004',
    slug: 'limpeza-comercial-diaria-ou-mensal',
    name: 'Limpeza comercial diária ou mensal',
    description: 'Contrato recorrente para manter a empresa sempre limpa.',
    tagline:
      'Uma rotina de limpeza combinada com você, para a empresa estar sempre pronta sem você precisar se preocupar.',
    includes: [
      'Rotina de limpeza combinada com você',
      'Frequência diária, semanal ou mensal',
      'Banheiros, copa e áreas comuns',
      'Reposição de papel e sabonete, se combinado',
      'Retirada do lixo',
      'Horário que não atrapalha o expediente',
    ],
    idealFor: ['Empresas e escritórios', 'Condomínios', 'Clínicas e comércios'],
  },
  {
    id: '00000000-0000-4000-8000-000000000006',
    slug: 'limpeza-de-escritorios',
    name: 'Limpeza de escritórios',
    description: 'Escritórios e locais de trabalho prontos para o dia.',
    tagline:
      'Ambiente de trabalho limpo e organizado, para a sua equipe render e seus clientes se sentirem bem.',
    includes: [
      'Mesas, cadeiras e estações de trabalho',
      'Pisos varridos, aspirados e passados',
      'Copa e cozinha',
      'Banheiros higienizados',
      'Vidros e divisórias',
      'Esvaziamento de lixeiras',
    ],
    idealFor: ['Escritórios e coworkings', 'Consultórios', 'Salas comerciais'],
  },
];

export function findServiceBySlug(slug: string | undefined): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function serviceWhatsappMessage(service: Service): string {
  return `Olá! Gostaria de um orçamento de ${service.name.toLowerCase()}.`;
}
