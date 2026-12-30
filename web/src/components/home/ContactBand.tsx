import { Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { getOpenStatus } from '../../lib/businessHours';
import { company, defaultWhatsappMessage, whatsappUrl } from '../../lib/company';
import { useNow } from '../../lib/motion';

export function ContactBand() {
  const status = getOpenStatus(useNow());

  return (
    <section aria-labelledby="contato" className="relative overflow-hidden bg-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-40 size-[36rem] -translate-y-1/2 rounded-full bg-emerald/45 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:py-20 md:grid-cols-[1.3fr_1fr] md:items-center">
        <div>
          <h2
            id="contato"
            className="scroll-mt-8 font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl"
          >
            Fale com a gente
          </h2>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 font-medium">
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-full ${
                status.open ? 'bg-lime shadow-[0_0_10px_rgb(207_218_88)]' : 'bg-white/50'
              }`}
            />
            {status.message}
          </p>

          <a
            href={whatsappUrl(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${company.whatsappDisplay}`}
            className="text-glow mt-8 block w-fit font-display text-[clamp(2.25rem,8vw,4.5rem)] leading-none font-extrabold tracking-tight text-lime decoration-lime/50 decoration-4 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {company.whatsappDisplay}
          </a>
          <p className="mt-4 text-white/75">Toque no número para abrir o WhatsApp.</p>
        </div>

        <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] sm:p-8">
          <dl className="space-y-6">
            <div>
              <dt className="flex items-center gap-2 font-semibold">
                <Clock aria-hidden="true" className="size-5 text-lime" />
                Horário
              </dt>
              {company.hours.map((h) => (
                <dd key={h.days} className="mt-1 text-white/85">
                  {h.days}: {h.time}
                </dd>
              ))}
            </div>
            <div>
              <dt className="flex items-center gap-2 font-semibold">
                <MapPin aria-hidden="true" className="size-5 text-lime" />
                Cidade
              </dt>
              <dd className="mt-1 text-white/85">{company.city}</dd>
            </div>
          </dl>
          <Link
            to="/orcamento"
            className="mt-8 flex min-h-12 items-center justify-center rounded-xl transition active:scale-[0.98] bg-lime px-6 font-semibold text-ink shadow-[0_0_32px_rgb(207_218_88/0.35)] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Pedir orçamento
          </Link>
        </div>
      </div>
    </section>
  );
}
