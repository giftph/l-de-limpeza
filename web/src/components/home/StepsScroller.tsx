import { CalendarDays, ClipboardList, FileText, Search, type LucideIcon } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { usePrefersReducedMotion, useScrollProgress } from '../../lib/motion';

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

const heading = (
  <h2
    id="como-funciona"
    className="font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl"
  >
    Como funciona
  </h2>
);

function StaticSteps() {
  return (
    <section aria-labelledby="como-funciona" className="hero-light text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        {heading}
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-3xl border border-white/15 bg-white/10 p-6">
              <span className="font-display text-5xl font-extrabold text-lime">{i + 1}</span>
              <h3 className="mt-3 flex items-center gap-2 font-display text-xl font-bold">
                <Icon aria-hidden="true" className="size-5 text-lime" />
                {title}
              </h3>
              <p className="mt-2 text-white/80">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function StepsScroller() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const onProgress = useCallback((p: number) => {
    setActive(Math.min(steps.length - 1, Math.floor(p * steps.length)));
  }, []);
  useScrollProgress(sectionRef, !reduced, onProgress);

  if (reduced) return <StaticSteps />;

  const current = steps[active]!;
  const CurrentIcon = current.icon;

  return (
    // 4 steps x ~55svh of scroll while the content stays pinned.
    <section
      ref={sectionRef}
      aria-labelledby="como-funciona"
      className="hero-light relative h-[220svh] text-white"
    >
      <div className="sticky top-0 flex h-svh items-center">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 md:grid-cols-[1fr_1.15fr] md:items-center md:gap-14">
          <div>
            {heading}

            {/* Screen readers get the full list; the animated view is visual only. */}
            <ol className="sr-only">
              {steps.map((step) => (
                <li key={step.title}>
                  {step.title}. {step.text}
                </li>
              ))}
            </ol>

            {/* Bar on mobile, vertical progress list on desktop. */}
            <div
              aria-hidden="true"
              className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/15 md:hidden"
            >
              <div className="h-full origin-left scale-x-(--p) rounded-full bg-lime" />
            </div>
            <ol aria-hidden="true" className="relative mt-10 hidden space-y-1 pl-6 md:block">
              <span className="absolute top-2 bottom-2 left-0 w-0.5 rounded-full bg-white/15" />
              <span className="absolute top-2 bottom-2 left-0 w-0.5 origin-top scale-y-(--p) rounded-full bg-lime shadow-[0_0_12px_rgb(207_218_88/0.7)]" />
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className={`py-2 font-display text-lg transition-colors ${
                    i === active ? 'font-bold text-white' : 'text-white/45'
                  }`}
                >
                  {step.title}
                </li>
              ))}
            </ol>
          </div>

          <div
            aria-hidden="true"
            key={active}
            className="step-in relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_30px_60px_rgb(16_38_26/0.4)] backdrop-blur-md sm:p-10"
          >
            <span className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-lime/25 blur-3xl" />
            <div className="relative flex items-start justify-between gap-6">
              <p className="text-glow font-display text-[clamp(6rem,22vw,10rem)] leading-[0.8] font-extrabold text-lime">
                {active + 1}
              </p>
              <span className="grid size-16 place-items-center rounded-2xl bg-lime text-ink shadow-[0_0_32px_rgb(207_218_88/0.45)]">
                <CurrentIcon className="size-8" />
              </span>
            </div>
            <p className="relative mt-8 font-display text-3xl font-bold tracking-tight">
              {current.title}
            </p>
            <p className="relative mt-3 max-w-md text-lg text-white/85">{current.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
