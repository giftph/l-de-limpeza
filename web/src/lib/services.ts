// Public service list, in display order (post-construction first: it is the
// company's main service). Ids match supabase/seed.sql so the quote form can
// send service_id without the public site reading the database.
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
    id: '00000000-0000-4000-8000-000000000002',
    slug: 'limpeza-pos-obra',
    name: 'Limpeza pós obra',
    description:
      'Limpeza grossa e fina depois de obras e reformas: remoção de poeira, respingos de tinta e cimento, vidros e pisos. Para casas, apartamentos, comércios e indústrias.',
    tagline:
      'A obra acabou, a poeira ficou. A gente faz a limpeza grossa e a limpeza fina e deixa o espaço pronto para morar ou trabalhar.',
    includes: [
      'Limpeza grossa e limpeza fina',
      'Remoção da poeira fina em todos os ambientes',
      'Retirada de respingos de tinta, massa e cimento',
      'Vidros, janelas e esquadrias',
      'Pisos e revestimentos',
      'Banheiros e cozinha prontos para uso',
    ],
    idealFor: [
      'Casas e apartamentos depois de reforma',
      'Imóveis recém-entregues pela construtora',
      'Lojas, escritórios e galpões depois da obra',
    ],
  },
  {
    id: '00000000-0000-4000-8000-000000000007',
    slug: 'limpeza-industrial',
    name: 'Limpeza industrial',
    description: 'Galpões, fábricas e áreas de produção limpos e organizados.',
    tagline:
      'Limpeza pesada para galpões, fábricas e áreas industriais, com equipe preparada para grandes espaços.',
    includes: [
      'Pisos industriais e áreas de circulação',
      'Remoção de poeira e resíduos das superfícies',
      'Banheiros, vestiários e refeitórios',
      'Vidros e janelas',
      'Áreas administrativas',
      'Recolhimento dos resíduos da limpeza',
    ],
    idealFor: [
      'Galpões e centros de distribuição',
      'Fábricas e indústrias',
      'Oficinas e áreas de produção',
    ],
  },
  {
    id: '00000000-0000-4000-8000-000000000009',
    slug: 'limpeza-de-galpoes',
    name: 'Limpeza de galpões',
    description: 'Galpões, depósitos e centros de distribuição limpos e prontos para operar.',
    tagline:
      'Galpão limpo do piso às docas, pronto para começar a operar, receber mercadoria ou ser entregue.',
    includes: [
      'Varrição e lavagem de pisos',
      'Remoção de poeira e teias',
      'Docas e áreas de carga e descarga',
      'Banheiros e vestiários',
      'Escritórios e áreas administrativas do galpão',
      'Recolhimento dos resíduos da limpeza',
    ],
    idealFor: [
      'Galpões novos antes de começar a operar',
      'Depósitos e centros de distribuição',
      'Galpões para alugar ou entregar',
    ],
  },
  {
    id: '00000000-0000-4000-8000-000000000008',
    slug: 'limpeza-de-imoveis-desocupados',
    name: 'Limpeza de imóveis desocupados',
    description: 'Imóvel vazio limpo para vender, alugar ou receber o próximo morador.',
    tagline:
      'Imóvel vazio pronto para visita, venda, aluguel ou entrega das chaves, sem poeira acumulada.',
    includes: [
      'Pisos, rodapés e cantos',
      'Banheiros completos: box, louças e azulejos',
      'Cozinha e área de serviço',
      'Armários por dentro e por fora',
      'Janelas, vidros e portas',
      'Remoção da poeira acumulada',
    ],
    idealFor: [
      'Imobiliárias e corretores',
      'Proprietários que vão vender ou alugar',
      'Imóveis fechados há muito tempo',
    ],
  },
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
];

export function findServiceBySlug(slug: string | undefined): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function serviceWhatsappMessage(service: Service): string {
  return `Olá! Gostaria de um orçamento de ${service.name.toLowerCase()}.`;
}
