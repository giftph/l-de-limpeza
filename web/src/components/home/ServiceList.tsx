import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { trackPointer } from '../../lib/pointer';
import { services } from '../../lib/services';
import { ServiceIcon } from '../ServiceIcon';

// Phones: compact rows, the whole row opens the service page.
// Desktop: cards with description, quote button and details link.
export function ServiceList() {
  return (
    <section aria-labelledby="servicos" className="relative overflow-hidden bg-ink text-white">
      {/* Soft green light behind the grid. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-emerald/35 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="servicos"
            className="scroll-mt-8 font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl"
          >
            Serviços
          </h2>
          <p className="max-w-sm text-white/70">
            Escolha o serviço e peça o orçamento. A gente responde pelo WhatsApp.
          </p>
        </div>

        <ul className="mt-8 grid gap-3 md:mt-10 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.id}
              onPointerMove={trackPointer}
              className="spotlight group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] transition-colors hover:border-lime/40 active:bg-white/[0.08] md:flex-col md:items-start md:rounded-3xl md:p-6"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lime text-ink shadow-[0_0_28px_rgb(207_218_88/0.35)] md:size-14">
                <ServiceIcon serviceId={service.id} className="size-6 md:size-7" />
              </span>
              <h3 className="flex-1 font-display text-lg leading-snug font-bold md:mt-1 md:flex-none md:text-xl">
                {/* On phones the link stretches over the whole row. */}
                <Link
                  to={`/servicos/${service.slug}`}
                  className="underline-offset-4 after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime md:after:hidden"
                >
                  {service.name}
                </Link>
              </h3>
              <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-lime md:hidden" />

              <p className="hidden flex-1 text-white/70 md:block">{service.description}</p>
              <div className="mt-2 hidden flex-wrap items-center gap-x-5 gap-y-3 md:flex">
                <Link
                  to={`/orcamento?servico=${service.id}`}
                  className="inline-flex min-h-11 w-fit items-center rounded-xl transition active:scale-[0.98] border border-white/25 px-5 text-sm font-semibold text-white transition group-hover:border-lime group-hover:bg-lime group-hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  Pedir orçamento deste serviço
                </Link>
                <Link
                  to={`/servicos/${service.slug}`}
                  aria-label={`Ver detalhes de ${service.name}`}
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-lime underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  Ver detalhes
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
