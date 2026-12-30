import {
  CalendarDays,
  ClipboardList,
  Clock,
  FileText,
  MapPin,
  MessageCircle,
  Search,
} from 'lucide-react';
import { Link } from 'react-router';
import { ServiceIcon } from '../components/ServiceIcon';
import { company, defaultWhatsappMessage, whatsappUrl } from '../lib/company';
import { services } from '../lib/services';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const steps = [
  {
    icon: ClipboardList,
    title: 'Você pede o orçamento',
    text: 'Preencha o formulário em poucos minutos.',
  },
  {
    icon: Search,
    title: 'A gente analisa',
    text: 'Nossa equipe avalia o serviço e define o valor.',
  },
  { icon: FileText, title: 'Você recebe o PDF', text: 'O orçamento chega pelo WhatsApp.' },
  {
    icon: CalendarDays,
    title: 'Agendamos a limpeza',
    text: 'Aprovou? Combinamos o melhor dia e horário.',
  },
];

const primaryButton =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2';

export function HomePage() {
  useDocumentMeta(
    'L de Limpeza | Limpeza profissional em Senador Canedo, GO',
    'Limpeza pós obra, pré e pós mudança, comercial, residencial, escritórios e eventos em Senador Canedo, GO. Peça seu orçamento.',
  );

  return (
    <div className="space-y-16">
      <section className="-mx-4 -mt-8 bg-brand px-4 py-12 text-white sm:rounded-b-3xl sm:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="inline-block rounded-full bg-lime px-3 py-1 text-sm font-semibold text-ink">
            {company.city}
          </p>
          <h1 className="mt-4 text-3xl leading-tight font-bold sm:text-5xl">
            Limpeza profissional para sua casa, empresa ou evento
          </h1>
          <p className="mt-4 text-lg text-white/90">
            Pós obra, mudança, escritórios, eventos e contratos diários ou mensais. Peça seu
            orçamento sem compromisso.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/orcamento"
              className={`${primaryButton} bg-lime text-ink hover:bg-white focus-visible:outline-white`}
            >
              Pedir orçamento
            </Link>
            <a
              href={whatsappUrl(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${primaryButton} border-2 border-white text-white hover:bg-white hover:text-brand-dark focus-visible:outline-white`}
            >
              <MessageCircle aria-hidden="true" className="size-5" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="servicos">
        <h2 id="servicos" className="text-2xl font-bold text-brand-dark">
          Serviços
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id} className="rounded-2xl border border-ink/10 p-5">
              <span className="grid size-12 place-items-center rounded-xl bg-lime/40 text-brand-dark">
                <ServiceIcon serviceId={service.id} className="size-6" />
              </span>
              <h3 className="mt-4 font-semibold">{service.name}</h3>
              <p className="mt-1 text-sm text-ink/75">{service.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="como-funciona">
        <h2 id="como-funciona" className="text-2xl font-bold text-brand-dark">
          Como funciona
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="flex gap-4 rounded-2xl bg-brand/5 p-5 lg:flex-col">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand font-bold text-white">
                {index + 1}
              </span>
              <div>
                <h3 className="flex items-center gap-2 font-semibold">
                  <Icon aria-hidden="true" className="size-4 text-brand" />
                  {title}
                </h3>
                <p className="mt-1 text-sm text-ink/75">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="contato" className="rounded-2xl border border-ink/10 p-6">
        <h2 id="contato" className="text-2xl font-bold text-brand-dark">
          Contato
        </h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="flex items-center gap-2 font-semibold">
              <MessageCircle aria-hidden="true" className="size-5 text-brand" />
              WhatsApp
            </dt>
            <dd className="mt-1">
              <a
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-dark underline underline-offset-4"
              >
                {company.whatsappDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 font-semibold">
              <MapPin aria-hidden="true" className="size-5 text-brand" />
              Cidade
            </dt>
            <dd className="mt-1">{company.city}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 font-semibold">
              <Clock aria-hidden="true" className="size-5 text-brand" />
              Horário
            </dt>
            {company.hours.map((h) => (
              <dd key={h.days} className="mt-1">
                {h.days}: {h.time}
              </dd>
            ))}
          </div>
        </dl>
      </section>
    </div>
  );
}
