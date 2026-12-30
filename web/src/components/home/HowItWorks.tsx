import { CalendarDays, ClipboardList, FileText, Search, type LucideIcon } from 'lucide-react';

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ClipboardList,
    title: 'Você pede o orçamento',
    text: 'Preencha o formulário em poucos minutos, pelo celular.',
  },
  {
    icon: Search,
    title: 'A gente analisa',
    text: 'Nossa equipe avalia o serviço e define o valor.',
  },
  {
    icon: FileText,
    title: 'Você recebe o PDF',
    text: 'O orçamento chega no seu WhatsApp, com validade de 15 dias.',
  },
  {
    icon: CalendarDays,
    title: 'Agendamos a limpeza',
    text: 'Aprovou? Combinamos o melhor dia e horário com você.',
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="como-funciona" className="hero-light text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-20">
        <h2
          id="como-funciona"
          className="scroll-mt-8 font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl"
        >
          Como funciona
        </h2>
        <ol className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="flex gap-4 rounded-3xl border border-white/15 bg-white/10 p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.2)] sm:block sm:p-6"
            >
              <span className="font-display text-4xl leading-none font-extrabold text-lime sm:text-5xl">
                {i + 1}
              </span>
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-bold sm:mt-4 sm:text-xl">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-lime" />
                  {title}
                </h3>
                <p className="mt-1 text-white/80 sm:mt-2">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
