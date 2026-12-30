import {
  CalendarClock,
  ChevronRight,
  MessageCircle,
  Sparkle,
  MessageSquareText,
} from 'lucide-react';
import { data, Link, useLoaderData, type LoaderFunctionArgs } from 'react-router';
import { HowItWorks } from '../components/home/HowItWorks';
import { ServiceIcon } from '../components/ServiceIcon';
import { OtherServices } from '../components/service/OtherServices';
import { IncludedList } from '../components/service/IncludedList';
import { getOpenStatus } from '../lib/businessHours';
import { company, whatsappUrl } from '../lib/company';
import { useNow } from '../lib/motion';
import { trackPointer } from '../lib/pointer';
import { findServiceBySlug, serviceWhatsappMessage, type Service } from '../lib/services';
import { useDocumentMeta } from '../lib/useDocumentMeta';

// Unknown slug -> 404 handled by the route errorElement.
export function serviceLoader({ params }: LoaderFunctionArgs): Service {
  const service = findServiceBySlug(params.slug);
  if (!service) throw data('Serviço não encontrado', { status: 404 });
  return service;
}

const button =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2';

export function ServicePage() {
  const service = useLoaderData<typeof serviceLoader>();
  const status = getOpenStatus(useNow());
  const quoteUrl = `/orcamento?servico=${service.id}`;
  const whatsapp = whatsappUrl(serviceWhatsappMessage(service));

  useDocumentMeta(
    `${service.name} em Goiânia e região | L de Limpeza`,
    `${service.name} em ${company.serviceArea}. ${service.description} Peça seu orçamento pelo site ou WhatsApp.`,
  );

  return (
    <>
      {/* Hero */}
      <section className="hero-light relative overflow-hidden text-white">
        <ServiceIcon
          serviceId={service.id}
          className="pointer-events-none absolute -right-16 -bottom-20 size-[26rem] text-white/[0.05] sm:size-[34rem]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pt-8 pb-16 sm:pb-24 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <nav aria-label="Trilha de navegação">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-white/70">
                <li>
                  <Link to="/" className="hover:text-white hover:underline">
                    Início
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-4" />
                </li>
                <li>Serviços</li>
                <li aria-hidden="true">
                  <ChevronRight className="size-4" />
                </li>
                <li aria-current="page" className="text-white">
                  {service.name}
                </li>
              </ol>
            </nav>

            <span className="mt-10 grid size-16 place-items-center rounded-2xl bg-white text-brand-dark shadow-[0_0_40px_rgb(255_255_255/0.3)]">
              <ServiceIcon serviceId={service.id} className="size-8" />
            </span>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,8vw,5rem)] leading-[1] font-extrabold tracking-[-0.035em]">
              {service.name}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">{service.tagline}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to={quoteUrl}
                className={`${button} bg-lime text-ink shadow-[0_0_32px_rgb(207_218_88/0.45)] hover:bg-white focus-visible:outline-white`}
              >
                Pedir orçamento deste serviço
              </Link>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} border border-white/40 bg-white/10 text-white hover:bg-white hover:text-brand-dark focus-visible:outline-white`}
              >
                <MessageCircle aria-hidden="true" className="size-5" />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <ul className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_24px_48px_rgb(1_30_13/0.45)]">
            {[
              { icon: CalendarClock, text: status.message },
              {
                icon: MessageSquareText,
                text: 'Orçamento pelo WhatsApp, com valor e o que está incluso',
              },
              ...company.hours.map((h) => ({
                icon: CalendarClock,
                text: `${h.days}: ${h.time}`,
              })),
            ].map(({ icon: Icon, text }, i) => (
              <li
                key={text}
                className={`flex items-start gap-3 py-3 ${i > 0 ? 'border-t border-white/15' : ''}`}
              >
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-white" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <IncludedList items={service.includes} />

      {/* Ideal for */}
      <section aria-labelledby="indicado" className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-emerald/30 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:py-20">
          <h2
            id="indicado"
            className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl"
          >
            Indicado para
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {service.idealFor.map((item) => (
              <li
                key={item}
                onPointerMove={trackPointer}
                className="spotlight flex items-center gap-4 rounded-3xl md:min-h-44 md:flex-col md:items-start md:justify-between md:gap-8 border border-white/10 bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] transition-colors hover:border-lime/40"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-white/15">
                  <Sparkle aria-hidden="true" className="size-5 fill-white text-white" />
                </span>
                <span className="font-display text-2xl leading-snug font-bold">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-white/75">
            Seu caso não está na lista?{' '}
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-lime underline underline-offset-4"
            >
              Conte pelo WhatsApp
            </a>{' '}
            e a gente avalia.
          </p>
        </div>
      </section>

      <HowItWorks />

      <OtherServices currentId={service.id} />

      {/* Final call to action */}
      <section aria-labelledby="cta" className="bg-lime text-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between">
          <h2
            id="cta"
            className="max-w-xl font-display text-3xl leading-tight font-extrabold tracking-[-0.03em] sm:text-4xl"
          >
            Peça o orçamento de {service.name.toLowerCase()} agora.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to={quoteUrl}
              className={`${button} bg-ink text-white hover:bg-deep focus-visible:outline-ink`}
            >
              Pedir orçamento
            </Link>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} border-2 border-ink text-ink hover:bg-ink hover:text-white focus-visible:outline-ink`}
            >
              <MessageCircle aria-hidden="true" className="size-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
