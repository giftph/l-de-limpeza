import type { PointerEvent } from 'react';
import { Link } from 'react-router';
import { services } from '../../lib/services';
import { ServiceIcon } from '../ServiceIcon';

// Moves the card's spotlight to the pointer position.
function trackPointer(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  el.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export function ServiceList() {
  return (
    <section aria-labelledby="servicos" className="relative overflow-hidden bg-ink text-white">
      {/* Soft green light behind the grid. */}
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
            Escolha o serviço e peça o orçamento. A gente responde pelo WhatsApp.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.id}
              onPointerMove={trackPointer}
              className="spotlight group flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] transition-colors hover:border-lime/40"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-lime text-ink shadow-[0_0_28px_rgb(207_218_88/0.35)]">
                <ServiceIcon serviceId={service.id} className="size-7" />
              </span>
              <h3 className="mt-5 font-display text-xl leading-snug font-bold">
                <Link
                  to={`/servicos/${service.slug}`}
                  className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  {service.name}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-white/70">{service.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link
                  to={`/orcamento?servico=${service.id}`}
                  className="inline-flex min-h-11 w-fit items-center rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition group-hover:border-lime group-hover:bg-lime group-hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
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
