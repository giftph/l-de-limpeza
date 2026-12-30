import { zodResolver } from '@hookform/resolvers/zod';
import {
  PROPERTY_TYPES,
  quoteRequestSchema,
  todayInBrasilia,
  type QuoteFieldErrors,
  type QuoteRequest,
  type QuoteRequestInput,
} from '@ldl/shared';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Link, useSearchParams } from 'react-router';
import { submitQuote } from '../lib/api';
import { whatsappUrl } from '../lib/company';
import { maskPhone } from '../lib/phoneMask';
import { buildQuoteWhatsappMessage, protocolFromId } from '../lib/quoteMessage';
import { services } from '../lib/services';
import { useDocumentMeta } from '../lib/useDocumentMeta';

const input =
  'mt-2 block min-h-12 w-full rounded-xl border border-ink/20 bg-white px-4 text-base text-ink placeholder:text-ink/40 focus:border-brand focus:ring-2 focus:ring-brand/30 focus:outline-none aria-[invalid=true]:border-red-700';

const submitErrors = {
  network: 'Sem conexão com o servidor. Confira sua internet e tente de novo.',
  server: 'Não foi possível enviar agora. Tente de novo em alguns minutos.',
  rate_limit:
    'Recebemos muitos pedidos seguidos deste aparelho. Tente mais tarde ou fale pelo WhatsApp.',
} as const;

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-ink">
        {label}
        {hint && <span className="ml-1 font-normal text-ink/55">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

// After saving, the customer sends the full request to the company on WhatsApp.
// Until the admin panel exists, this is how the company learns about new requests.
function SuccessCard({ id, request }: { id: string; request: QuoteRequest }) {
  const protocol = protocolFromId(id);
  return (
    <div role="status" className="text-center">
      <CheckCircle2 aria-hidden="true" className="mx-auto size-16 text-brand" />
      <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight">Pedido recebido!</h2>
      <p className="mt-4 inline-block rounded-xl bg-brand/[0.08] px-4 py-2 font-medium">
        Número do pedido: <strong className="font-display tracking-wider">{protocol}</strong>
      </p>
      <p className="mx-auto mt-6 max-w-md text-lg text-ink/80">
        <strong className="text-ink">Último passo, {request.name.split(' ')[0]}:</strong> envie o
        pedido para nós pelo WhatsApp. A mensagem já vai pronta, é só tocar em enviar.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <a
          href={whatsappUrl(buildQuoteWhatsappMessage(request, id))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-brand px-7 text-lg font-semibold text-white shadow-[0_12px_32px_rgb(2_120_50/0.35)] hover:bg-brand-dark"
        >
          <MessageCircle aria-hidden="true" className="size-5" />
          Enviar pelo WhatsApp
        </a>
        <Link
          to="/"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/20 px-6 font-semibold hover:border-brand"
        >
          Voltar para o início
        </Link>
      </div>
    </div>
  );
}

export function QuotePage() {
  useDocumentMeta(
    'Pedir orçamento | L de Limpeza',
    'Peça seu orçamento de limpeza em Goiânia e região. Resposta pelo WhatsApp.',
  );

  const [params] = useSearchParams();
  const preselected = services.find((s) => s.id === params.get('servico'))?.id ?? '';
  const [sent, setSent] = useState<{ id: string; request: QuoteRequest } | null>(null);
  const [submitError, setSubmitError] = useState<keyof typeof submitErrors | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<QuoteRequestInput, unknown, QuoteRequest>({
    resolver: zodResolver(quoteRequestSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      phone: '',
      serviceId: preselected,
      propertyType: undefined,
      areaM2: '',
      neighborhood: '',
      desiredDate: '',
      notes: '',
      consent: undefined,
      website: '',
    },
  });

  const onSubmit = async (data: QuoteRequest) => {
    setSubmitError(null);
    const result = await submitQuote(data);
    if (result.ok) {
      setSent({ id: result.id, request: data });
      window.scrollTo({ top: 0 });
      return;
    }
    if (result.kind === 'validation') {
      for (const [field, message] of Object.entries(result.fields) as [
        keyof QuoteFieldErrors,
        string,
      ][]) {
        setError(field, { message });
      }
      return;
    }
    setSubmitError(result.kind);
  };

  // Accessible error wiring for each field.
  const a11y = (field: keyof QuoteRequestInput) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });

  return (
    <>
      <section className="hero-light text-white">
        <div className="mx-auto max-w-3xl px-4 pt-12 pb-28 sm:pt-16">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Pedir orçamento
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">
            Preencha em poucos minutos. A gente responde pelo WhatsApp com o valor e o que está
            incluso, sem cadastro.
          </p>
        </div>
      </section>

      <div className="mx-auto -mt-20 max-w-3xl px-4 pb-16">
        <div className="rounded-3xl bg-white p-6 shadow-[0_24px_60px_rgb(1_30_13/0.18)] ring-1 ring-ink/5 sm:p-10">
          {sent ? (
            <SuccessCard id={sent.id} request={sent.request} />
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-700/30 bg-red-50 p-4 text-red-800"
                >
                  <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                  <p>{submitErrors[submitError]}</p>
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="name" label="Nome" error={errors.name?.message}>
                  <input
                    id="name"
                    autoComplete="name"
                    className={input}
                    {...a11y('name')}
                    {...register('name')}
                  />
                </Field>
                <Field id="phone" label="WhatsApp com DDD" error={errors.phone?.message}>
                  <Controller
                    control={control}
                    name="phone"
                    render={({ field }) => (
                      <input
                        id="phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        placeholder="(62) 9 0000-0000"
                        className={input}
                        {...a11y('phone')}
                        name={field.name}
                        ref={field.ref}
                        value={field.value}
                        onBlur={field.onBlur}
                        onChange={(e) => field.onChange(maskPhone(e.target.value))}
                      />
                    )}
                  />
                </Field>
              </div>

              <Field id="serviceId" label="Serviço" error={errors.serviceId?.message}>
                <select
                  id="serviceId"
                  className={input}
                  {...a11y('serviceId')}
                  {...register('serviceId')}
                >
                  <option value="">Escolha um serviço</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  id="propertyType"
                  label="Tipo de imóvel"
                  error={errors.propertyType?.message}
                >
                  <select
                    id="propertyType"
                    className={input}
                    defaultValue=""
                    {...a11y('propertyType')}
                    {...register('propertyType')}
                  >
                    <option value="" disabled>
                      Escolha o tipo
                    </option>
                    {PROPERTY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field
                  id="areaM2"
                  label="Área aproximada"
                  hint="(m², opcional)"
                  error={errors.areaM2?.message}
                >
                  <input
                    id="areaM2"
                    inputMode="decimal"
                    placeholder="Ex.: 80"
                    className={input}
                    {...a11y('areaM2')}
                    {...register('areaM2')}
                  />
                </Field>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="neighborhood" label="Bairro" error={errors.neighborhood?.message}>
                  <input
                    id="neighborhood"
                    autoComplete="address-level3"
                    className={input}
                    {...a11y('neighborhood')}
                    {...register('neighborhood')}
                  />
                </Field>
                <Field
                  id="desiredDate"
                  label="Data desejada"
                  hint="(opcional)"
                  error={errors.desiredDate?.message}
                >
                  <input
                    id="desiredDate"
                    type="date"
                    min={todayInBrasilia()}
                    className={input}
                    {...a11y('desiredDate')}
                    {...register('desiredDate')}
                  />
                </Field>
              </div>

              <Field id="notes" label="Observações" hint="(opcional)" error={errors.notes?.message}>
                <textarea
                  id="notes"
                  rows={4}
                  placeholder="Conte o que precisa: cômodos, horário preferido, acesso ao local..."
                  className={`${input} py-3`}
                  {...a11y('notes')}
                  {...register('notes')}
                />
              </Field>

              {/* Honeypot: hidden from people and screen readers, bots tend to fill it. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Site</label>
                <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 size-5 shrink-0 accent-brand"
                    {...a11y('consent')}
                    {...register('consent')}
                  />
                  <span className="text-ink/80">
                    Concordo com o uso dos meus dados para receber este orçamento, conforme a{' '}
                    <Link
                      to="/privacidade"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-dark underline underline-offset-4"
                    >
                      política de privacidade
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p id="consent-error" className="mt-1.5 text-sm font-medium text-red-700">
                    {errors.consent.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-brand px-8 text-lg font-semibold text-white shadow-[0_12px_32px_rgb(2_120_50/0.35)] hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70 sm:w-auto"
              >
                {isSubmitting && <Loader2 aria-hidden="true" className="size-5 animate-spin" />}
                {isSubmitting ? 'Enviando...' : 'Enviar pedido'}
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
