import { Check } from 'lucide-react';

export function IncludedList({ items }: { items: string[] }) {
  return (
    <section aria-labelledby="incluso" className="bg-white text-ink">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:py-20 md:grid-cols-[1fr_1.4fr] md:gap-10">
        <div>
          <h2
            id="incluso"
            className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl"
          >
            O que está incluso
          </h2>
          <p className="mt-4 max-w-sm text-lg text-ink/75">
            Itens que fazem parte do serviço. Precisa de algo a mais? Escreva nas observações do
            pedido.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-4 rounded-2xl border border-brand/25 bg-brand/[0.06] p-4 sm:p-5"
            >
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white shadow-[0_0_16px_rgb(0_176_79/0.45)]"
              >
                <Check className="size-4" strokeWidth={3} />
              </span>
              <span className="pt-1 font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
