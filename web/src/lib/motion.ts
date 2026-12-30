import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react';

const reducedQuery = '(prefers-reduced-motion: reduce)';

function subscribeReduced(callback: () => void) {
  if (typeof window.matchMedia !== 'function') return () => {};
  const mql = window.matchMedia(reducedQuery);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

// No matchMedia (tests, very old browsers) = treat as reduced: static layout.
function getReduced() {
  return typeof window.matchMedia !== 'function' || window.matchMedia(reducedQuery).matches;
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReduced, getReduced, () => true);
}

/**
 * Scroll progress (0..1) of a tall section while its sticky child is pinned.
 * Writes `--p` on the element every animation frame instead of re-rendering React,
 * and optionally reports the value through onProgress (keep that callback stable).
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  onProgress?: (p: number) => void,
  // 'pinned': 0..1 while a tall section scrolls past its sticky child.
  // 'through': 0..1 from entering the viewport bottom to leaving the top.
  // 'leave': 0..1 while an element at the top scrolls away (done at 55% of a screen).
  mode: 'pinned' | 'through' | 'leave' = 'pinned',
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw =
        mode === 'leave'
          ? // Counts from the first scroll for elements that start in the first screen.
            (window.scrollY - Math.max(0, rect.top + window.scrollY - vh)) /
            (Math.min(rect.height, vh) * 0.55)
          : mode === 'through'
            ? (vh - rect.top) / (vh + rect.height)
            : rect.height > vh
              ? -rect.top / (rect.height - vh)
              : 1;
      const p = Math.min(1, Math.max(0, raw));
      el.style.setProperty('--p', p.toFixed(4));
      onProgress?.(p);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref, enabled, onProgress, mode]);
}

/** Re-renders every minute (for the live "open now" status). */
export function useNow(intervalMs = 60_000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}
