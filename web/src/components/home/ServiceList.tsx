import { Link } from 'react-router';
import { trackPointer } from '../../lib/pointer';
import { services } from '../../lib/services';
import { ServiceIcon } from '../ServiceIcon';

// One row of compact cards: 5 columns on desktop, a horizontal snap row on
// smaller screens (swipe sideways).
export function ServiceList() {
  return (
    <section aria-labelledby="servicos" className="relative overflow-hidden bg-ink text-white">
      {/* Soft green light behind the row. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-emerald/35 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="servicos"
            className="font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl"
          >
            Serviços
          </h2>
          <p className="max-w-sm text-white/70">
            Escolha o serviço e peça orçamento. Responderemos pelo WhatsApp.
          </p>
        </div>

        <ul className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {services.map((service) => (
            <li
              key={service.id}
              onPointerMove={trackPointer}
              className="spotlight group flex w-[15rem] shrink-0 snap-start flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] transition-colors hover:border-lime/40 lg:w-auto"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-white text-brand-dark shadow-[0_0_24px_rgb(255_255_255/0.25)]">
                <ServiceIcon serviceId={service.id} className="size-6" />
              </span>
              <h3 className="mt-4 font-display text-base leading-snug font-bold">
                <Link
                  to={`/servicos/${service.slug}`}
                  className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  {service.name}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm text-white/70">{service.description}</p>

              <div className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4">
                <Link
                  to={`/orcamento?servico=${service.id}`}
                  aria-label={`Pedir orçamento de ${service.name}`}
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition group-hover:border-lime group-hover:bg-lime group-hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  Pedir orçamento
                </Link>
                <Link
                  to={`/servicos/${service.slug}`}
                  aria-label={`Ver detalhes de ${service.name}`}
                  className="inline-flex min-h-10 items-center justify-center text-sm font-semibold text-lime underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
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
