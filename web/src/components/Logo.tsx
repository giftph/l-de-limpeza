// Placeholder until the real logo file is added at src/assets/logo.jpg.
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2" role="img" aria-label="L de Limpeza">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-lg bg-brand font-display text-xl font-extrabold text-lime"
      >
        L
      </span>
      <span
        aria-hidden="true"
        className="font-display text-xl font-extrabold tracking-tight text-brand-dark"
      >
        de Limpeza
      </span>
    </span>
  );
}
