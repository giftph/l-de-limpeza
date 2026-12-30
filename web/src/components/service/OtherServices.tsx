import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { services } from '../../lib/services';
import { ServiceIcon } from '../ServiceIcon';

// Horizontal snap carousel on mobile, grid on desktop.
export function OtherServices({ currentId }: { currentId: string }) {
  const others = services.filter((s) => s.id !== currentId);

  return (
    <section aria-labelledby="outros" className="bg-white text-ink">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-20">
        <h2
          id="outros"
          className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl"
        >
          Outros serviços
        </h2>
        <ul className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {others.map((service) => (
            <li key={service.id} className="w-[75%] shrink-0 snap-start sm:w-auto">
              <Link
                to={`/servicos/${service.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-ink/10 p-5 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_18px_40px_rgb(1_61_27/0.15)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <span className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl bg-deep text-white">
                    <ServiceIcon serviceId={service.id} className="size-6" />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 text-ink/40 transition group-hover:text-brand"
                  />
                </span>
                <span className="mt-4 font-display text-lg leading-snug font-bold">
                  {service.name}
                </span>
                <span className="mt-1 text-sm text-ink/70">{service.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
