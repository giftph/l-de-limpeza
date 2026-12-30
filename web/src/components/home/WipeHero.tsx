import { ArrowDown, CalendarClock, MessageCircle, MessageSquareText } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { getOpenStatus } from '../../lib/businessHours';
import { company, defaultWhatsappMessage, whatsappUrl } from '../../lib/company';
import { useNow, usePrefersReducedMotion, useScrollProgress } from '../../lib/motion';

type Variant = 'clean' | 'dust';

const button =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2';

const headline =
  'font-display text-[clamp(2.75rem,10vw,6.25rem)] leading-[0.98] font-extrabold tracking-[-0.035em]';

/**
 * Same layout rendered twice: the real (clean) content underneath and a dusty
 * copy on top. The dusty copy is decorative: aria-hidden, no pointer events,
 * no focusable elements.
 */
function HeroContent({ variant, status }: { variant: Variant; status: string }) {
  const clean = variant === 'clean';
  const muted = clean ? 'text-white/85' : 'text-ink/55';

  const facts = [
    { icon: CalendarClock, text: status },
    { icon: MessageSquareText, text: 'Orçamento pelo WhatsApp, com valor e o que está incluso' },
    ...company.hours.map((h) => ({ icon: CalendarClock, text: `${h.days}: ${h.time}` })),
  ];

  return (
    <div className="mx-auto grid h-full max-w-6xl items-center gap-10 px-4 pt-6 pb-16 md:grid-cols-[1.35fr_1fr]">
      <div>
        <p className={`font-semibold ${clean ? 'text-lime' : 'text-ink/55'}`}>
          {company.serviceArea}
        </p>
        {clean ? (
          <h1 className={`mt-3 ${headline}`}>Deixa que a gente limpa.</h1>
        ) : (
          <p className={`mt-3 ${headline} text-ink/75`}>Deixa que a gente limpa.</p>
        )}
        <p className={`mt-6 max-w-xl text-lg ${muted}`}>
          Pós obra, mudança, escritórios, casas e contratos diários ou mensais em{' '}
          {company.serviceArea}.
        </p>
        <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
          {clean ? (
            <>
              <Link
                to="/orcamento"
                className={`${button} bg-lime text-ink shadow-[0_0_32px_rgb(207_218_88/0.45)] hover:bg-white hover:shadow-[0_0_40px_rgb(255_255_255/0.5)] focus-visible:outline-white`}
              >
                Pedir orçamento
              </Link>
              <a
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-brand-dark focus-visible:outline-white`}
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
              {/* Absolute so both layers keep the exact same layout. */}
              <span className="absolute top-full left-0 mt-6 flex items-center gap-2 text-sm font-semibold text-ink/70">
                Role para limpar
                <ArrowDown className="size-4 motion-safe:animate-bounce" />
              </span>
            </>
          )}
        </div>
      </div>

      {/* Glass card with real facts; hidden on small screens to keep the hero focused. */}
      <ul
        className={`hidden rounded-3xl border p-6 md:block ${
          clean
            ? 'border-white/20 bg-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_24px_48px_rgb(16_38_26/0.35)] backdrop-blur-md'
            : 'border-ink/15 bg-ink/5'
        }`}
      >
        {facts.map(({ icon: Icon, text }, i) => (
          <li
            key={text}
            className={`flex items-start gap-3 py-3 ${i > 0 ? (clean ? 'border-t border-white/15' : 'border-t border-ink/10') : ''}`}
          >
            <Icon
              aria-hidden="true"
              className={`mt-0.5 size-5 shrink-0 ${clean ? 'text-lime' : 'text-ink/45'}`}
            />
            <span className={clean ? 'text-white' : 'text-ink/60'}>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WipeHero() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const status = getOpenStatus(useNow()).message;

  // The hero is wiped as it scrolls away; nothing is pinned, so scrolling never stops.
  useScrollProgress(sectionRef, !reduced, undefined, 'leave');

  // Blade angle follows the diagonal: the line moves 25% of the width over the full height.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduced) return;
    const update = () => {
      const angle = Math.atan((0.25 * stage.clientWidth) / stage.clientHeight);
      stage.style.setProperty('--angle', `${((angle * 180) / Math.PI).toFixed(2)}deg`);
    };
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update);
      return () => window.removeEventListener('resize', update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [reduced]);

  if (reduced) {
    return (
      <section aria-label="Apresentação" className="hero-light text-white">
        <div className="min-h-[80svh]">
          <HeroContent variant="clean" status={status} />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Apresentação"
      className="wipe relative h-svh overflow-x-clip"
    >
      <div ref={stageRef} className="relative h-full overflow-hidden">
        <div className="hero-light absolute inset-0 text-white">
          <HeroContent variant="clean" status={status} />
        </div>

        {/* Wet sheen on the freshly cleaned side, right behind the blade. */}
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

        {/* Squeegee: rubber blade with a glowing lime edge. */}
        <div
          aria-hidden="true"
          className="wipe-blade pointer-events-none absolute top-1/2 h-[150%] w-3 rounded-full border-l-4 border-lime bg-ink shadow-[-6px_0_28px_rgb(207_218_88/0.55)]"
        />
      </div>
    </section>
  );
}
