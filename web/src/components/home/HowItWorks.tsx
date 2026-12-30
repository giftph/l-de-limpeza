import { Check } from 'lucide-react';
import { steps } from '../../lib/steps';

export const howItWorksIntro =
  'Do pedido à limpeza em quatro passos, tudo combinado pelo WhatsApp.';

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
                  <span className="grid size-12 place-items-center rounded-xl bg-lime text-ink shadow-[0_0_24px_rgb(207_218_88/0.35)]">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="text-sm font-semibold text-white/55">Passo {i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-xl leading-snug font-bold">{title}</h3>
                <p className="mt-2 text-white/75">{text}</p>
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-white/85">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-lime" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
