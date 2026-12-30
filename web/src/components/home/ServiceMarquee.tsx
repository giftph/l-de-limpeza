import { Sparkle } from 'lucide-react';
import { Fragment, useRef } from 'react';
import { usePrefersReducedMotion, useScrollProgress } from '../../lib/motion';
import { services } from '../../lib/services';

// Decorative band: service names slide sideways as the page scrolls.
export function ServiceMarquee() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref, !reduced, undefined, 'through');

  const names = [...services, ...services].map((s) => s.name);

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden bg-lime py-5 text-ink">
      <div className="flex w-max translate-x-[calc(var(--p,0.5)*-40%)] items-center gap-6 font-display text-2xl font-extrabold tracking-tight whitespace-nowrap sm:text-3xl">
        {names.map((name, i) => (
          <Fragment key={i}>
            <span>{name}</span>
            <Sparkle className="size-5 shrink-0 fill-ink" />
          </Fragment>
        ))}
      </div>
    </div>
  );
}
