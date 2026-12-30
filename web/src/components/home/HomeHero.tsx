import { ArrowDown, CalendarClock, FileText, MessageCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { getOpenStatus, type OpenStatus } from '../../lib/businessHours';
import { company, defaultWhatsappMessage, whatsappUrl } from '../../lib/company';
import { useNow, usePrefersReducedMotion, useScrollProgress } from '../../lib/motion';

type Variant = 'clean' | 'dust';

const button =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 font-semibold transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2';

/**
 * Same layout rendered twice: the real (clean) content in the page flow and a
 * dusty copy laid exactly on top. The dusty copy is decorative: aria-hidden,
 * no pointer events, no links.
 */
function HeroContent({ variant, status }: { variant: Variant; status: OpenStatus }) {
  const clean = variant === 'clean';
  const muted = clean ? 'text-white/85' : 'text-ink/55';
  const facts = [
    { icon: FileText, text: 'Orçamento em PDF no seu WhatsApp, válido por 15 dias' },
    ...company.hours.map((h) => ({ icon: CalendarClock, text: `${h.days}: ${h.time}` })),
  ];

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:py-20 md:min-h-[78svh] md:grid-cols-[1.35fr_1fr]">
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className={`font-semibold ${clean ? 'text-lime' : 'text-ink/55'}`}>{company.city}</p>
          <p
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${
              clean ? 'border-white/20 bg-white/10' : 'border-ink/15 text-ink/55'
            }`}
          >
            <span
              aria-hidden="true"
              className={`size-2 rounded-full ${
                !clean
                  ? 'bg-ink/30'
                  : status.open
                    ? 'bg-lime shadow-[0_0_8px_rgb(207_218_88)]'
                    : 'bg-white/50'
              }`}
            />
            {status.message}
          </p>
        </div>

        {clean ? (
          <h1 className="mt-3 font-display text-[clamp(2.5rem,11vw,6.25rem)] leading-[1] font-extrabold tracking-[-0.035em]">
            Deixa que a gente limpa.
          </h1>
        ) : (
          <p className="mt-3 font-display text-[clamp(2.5rem,11vw,6.25rem)] leading-[1] font-extrabold tracking-[-0.035em] text-ink/75">
            Deixa que a gente limpa.
          </p>
        )}
        <p className={`mt-5 max-w-xl text-lg ${muted}`}>
          Pós obra, mudança, escritórios, casas e contratos diários ou mensais em {company.city}.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {clean ? (
            <>
              <Link
                to="/orcamento"
                className={`${button} bg-lime text-ink shadow-[0_0_32px_rgb(207_218_88/0.45)] hover:bg-white focus-visible:outline-white`}
              >
                Pedir orçamento
              </Link>
              <a
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} border border-white/40 bg-white/10 text-white hover:bg-white hover:text-brand-dark focus-visible:outline-white`}
              >
                <MessageCircle aria-hidden="true" className="size-5" />
                Falar no WhatsApp
              </a>
            </>
          ) : (
            <>
              <span className={`${button} bg-ink/15 text-ink/55`}>Pedir orçamento</span>
              <span className={`${button} border border-ink/25 text-ink/55`}>
                <MessageCircle aria-hidden="true" className="size-5" />
                Falar no WhatsApp
              </span>
            </>
          )}
        </div>

        {/* Dust layer keeps the same line (invisible) so both layers stay aligned,
            and shows the scroll hint on top of it. */}
        <p className={`relative mt-4 text-sm ${clean ? 'text-white/70' : ''}`}>
          <span className={clean ? '' : 'invisible'}>
            Sem cadastro. Você recebe o orçamento direto no WhatsApp.
          </span>
          {!clean && (
            <span className="absolute inset-x-0 top-0 flex items-center gap-2 font-semibold text-ink/70">
              Role para limpar
              <ArrowDown className="size-4 motion-safe:animate-bounce" />
            </span>
          )}
        </p>
      </div>

      <ul
        className={`rounded-3xl border p-5 sm:p-6 ${
          clean
            ? 'border-white/20 bg-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_24px_48px_rgb(1_30_13/0.35)]'
            : 'border-ink/15 bg-ink/5'
        }`}
      >
        {facts.map(({ icon: Icon, text }, i) => (
          <li
            key={text}
            className={`flex items-start gap-3 py-3 ${
              i > 0 ? (clean ? 'border-t border-white/15' : 'border-t border-ink/10') : ''
            }`}
          >
            <Icon
              aria-hidden="true"
              className={`mt-0.5 size-5 shrink-0 ${clean ? 'text-lime' : 'text-ink/45'}`}
            />
            <span className={clean ? '' : 'text-ink/60'}>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The page starts dusty and a squeegee wipes it clean as the hero scrolls away.
// Nothing is pinned: the page always moves with the finger.
export function HomeHero() {
  const reduced = usePrefersReducedMotion();
  const status = getOpenStatus(useNow());
  const ref = useRef<HTMLElement>(null);

  useScrollProgress(ref, !reduced, undefined, 'leave');

  // Blade angle follows the diagonal: the line moves 25% of the width over the full height.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const update = () => {
      const angle = Math.atan((0.25 * el.clientWidth) / el.clientHeight);
      el.style.setProperty('--angle', `${((angle * 180) / Math.PI).toFixed(2)}deg`);
    };
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section
      ref={ref}
      aria-label="Apresentação"
      className="hero-light wipe relative overflow-hidden text-white"
    >
      <HeroContent variant="clean" status={status} />

      {!reduced && (
        <>
          <div
            aria-hidden="true"
            className="wipe-sheen pointer-events-none absolute top-1/2 h-[150%] w-36 blur-md"
          />
          <div
            aria-hidden="true"
            className="wipe-dust dust-texture pointer-events-none absolute inset-0"
          >
            <HeroContent variant="dust" status={status} />
          </div>
          <div
            aria-hidden="true"
            className="wipe-blade pointer-events-none absolute top-1/2 h-[150%] w-3 rounded-full border-l-4 border-lime bg-ink shadow-[-6px_0_28px_rgb(207_218_88/0.55)]"
          />
        </>
      )}
    </section>
  );
}
