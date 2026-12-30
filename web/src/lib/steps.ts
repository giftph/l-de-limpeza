import {
  CalendarCheck,
  ClipboardList,
  MessageSquareText,
  Search,
  type LucideIcon,
} from 'lucide-react';

// How the service works, shared by the home page and the service pages.
// The company does not send PDFs: the quote is delivered on WhatsApp.
export type Step = {
  icon: LucideIcon;
  title: string;
  text: string;
  details: string[];
};

export const steps: Step[] = [
  {
    icon: ClipboardList,
    title: 'Você pede o orçamento',
    text: 'Conte pelo site ou pelo WhatsApp o que precisa ser limpo.',
    details: [
      'Formulário rápido, sem cadastro',
      'Serviço, tipo de imóvel e data desejada',
      'Mande um vídeo ou agende uma visita',
    ],
  },
  {
    icon: Search,
    title: 'Avaliamos o serviço',
    text: 'Nossa equipe analisa o grau de sujidade e os tipos de equipamentos e materiais necessários.',
    details: ['Tiramos dúvidas com você, se precisar', 'Definimos o que entra no serviço'],
  },
  {
    icon: MessageSquareText,
    title: 'Entregamos o orçamento',
    text: 'Você recebe pelo WhatsApp o valor e tudo o que está incluso.',
    details: [
      'Mão de obra',
      'Todos os produtos necessários',
      'Todos os equipamentos necessários',
      'Itens do serviço descritos',
    ],
  },
  {
    icon: CalendarCheck,
    title: 'Agendamos a limpeza',
    text: 'Aprovou? Combinamos o melhor dia e horário para você.',
    details: ['Dia e horário confirmados com você', 'Equipe no local no horário combinado'],
  },
];
