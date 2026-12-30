import { Check, ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { steps } from '../../lib/steps';

export const howItWorksIntro = 'Do pedido à limpeza em quatro passos.';

const VISIBLE_DETAILS = 3;

// Shows the first 3 details; a "Ver mais" button reveals the rest.
function StepDetails({ details }: { details: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const hasMore = details.length > VISIBLE_DETAILS;
  const visible = expanded ? details : details.slice(0, VISIBLE_DETAILS);

  return (
    <div className="mt-4 border-t border-white/10 pt-4">
      <ul id={listId} className="space-y-2">
        {visible.map((d) => (
          <li key={d} className="flex items-start gap-2 text-sm text-white/85">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-white" />
            {d}
          </li>
        ))}
      </ul>
      {hasMore && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {expanded ? 'Ver menos' : `Ver mais (${details.length - VISIBLE_DETAILS})`}
          <ChevronDown
            aria-hidden="true"
            className={`size-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </button>
      )}
    </div>
  );
}

// Static version: used on service pages and as the reduced-motion fallback.
export function HowItWorks() {
  return (
    <section
      aria-labelledby="como-funciona"
      className="hero-light relative overflow-hidden text-white"
    >
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <h2
          id="como-funciona"
          className="font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl"
        >
          Como funciona
        </h2>
        <p className="mt-3 max-w-xl text-lg text-white/75">{howItWorksIntro}</p>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text, details }, i) => (
            <li
              key={title}
              className="rounded-3xl bg-gradient-to-br from-lime/40 via-white/10 to-white/5 p-px"
            >
              <div className="flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-deep/85 p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-white text-brand-dark shadow-[0_0_24px_rgb(255_255_255/0.25)]">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="text-sm font-semibold text-white/55">Passo {i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-xl leading-snug font-bold">{title}</h3>
                <p className="mt-2 text-white/75">{text}</p>
                <StepDetails details={details} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
