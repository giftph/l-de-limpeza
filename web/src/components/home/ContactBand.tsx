import { ArrowUpRight, Check, Clock, MapPin, MessageCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { getOpenStatus } from '../../lib/businessHours';
import { company, defaultWhatsappMessage, whatsappUrl } from '../../lib/company';
import { useNow } from '../../lib/motion';

function ChannelIcon({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-lime ring-1 ring-white/15">
      {children}
    </span>
  );
}

export function ContactBand() {
  const status = getOpenStatus(useNow());

  return (
    <section aria-labelledby="contato" className="relative overflow-hidden bg-deep text-white">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-80 w-[40rem] rounded-full bg-emerald/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14">
        <div>
          <h2
            id="contato"
            className="font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl"
          >
            Fale com a gente
          </h2>
          <p className="mt-3 max-w-lg text-lg text-white/75">
            Tire dúvidas, combine os detalhes ou peça seu orçamento direto pelo WhatsApp.
          </p>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium">
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-full ${
                status.open ? 'bg-lime shadow-[0_0_10px_rgb(207_218_88)]' : 'bg-white/50'
              }`}
            />
            {status.message}
          </p>

          <ul className="mt-8 divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]">
            <li>
              <a
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${company.whatsappDisplay}`}
                className="group flex items-center gap-4 p-5 transition-colors hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lime"
              >
                <ChannelIcon>
                  <MessageCircle aria-hidden="true" className="size-6" />
                </ChannelIcon>
                <span className="flex-1">
                  <span className="block text-sm text-white/60">WhatsApp</span>
                  <span className="block font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {company.whatsappDisplay}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-6 text-white/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                />
              </a>
            </li>
            <li className="flex items-start gap-4 p-5">
              <ChannelIcon>
                <Clock aria-hidden="true" className="size-6" />
              </ChannelIcon>
              <dl>
                <dt className="text-sm text-white/60">Horário de atendimento</dt>
                {company.hours.map((h) => (
                  <dd key={h.days} className="mt-0.5 font-medium">
                    {h.days}: {h.time}
                  </dd>
                ))}
              </dl>
            </li>
            <li className="flex items-start gap-4 p-5">
              <ChannelIcon>
                <MapPin aria-hidden="true" className="size-6" />
              </ChannelIcon>
              <dl>
                <dt className="text-sm text-white/60">Onde atendemos</dt>
                <dd className="mt-0.5 font-medium">{company.serviceArea}</dd>
              </dl>
            </li>
          </ul>
        </div>

        {/* Highlight card: the main action of the section. */}
        <div className="rounded-[2rem] bg-white p-7 text-ink shadow-[0_30px_80px_rgb(1_30_13/0.55)] sm:p-10">
          <h3 className="font-display text-3xl font-extrabold tracking-[-0.02em]">
            Peça seu orçamento
          </h3>
          <p className="mt-3 text-lg text-ink/70">
            Conte o que precisa em poucos minutos. A gente responde pelo WhatsApp com o valor e o
            que está incluso.
          </p>
          <ul className="mt-6 space-y-3">
            {['Sem cadastro', 'Resposta pelo WhatsApp', 'Você escolhe o melhor dia'].map((item) => (
              <li key={item} className="flex items-center gap-3 font-medium">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              to="/orcamento"
              className="inline-flex min-h-13 items-center justify-center rounded-full bg-brand px-6 text-lg font-semibold text-white shadow-[0_12px_32px_rgb(2_120_50/0.35)] transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Pedir orçamento
            </Link>
            <a
              href={whatsappUrl(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/15 px-6 font-semibold transition hover:border-brand hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <MessageCircle aria-hidden="true" className="size-5" />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
