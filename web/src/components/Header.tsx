import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { Logo } from './Logo';

const nav = [
  { to: '/#servicos', label: 'Serviços' },
  { to: '/#como-funciona', label: 'Como funciona' },
  { to: '/#contato', label: 'Contato' },
];

export function Header() {
  const location = useLocation();
  // The menu remembers the location it was opened on, so any navigation closes it.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === location.key;
  const setOpen = (fn: (v: boolean) => boolean) => setOpenedAt(fn(open) ? location.key : null);

  return (
    <header className="relative z-20 border-b border-ink/10 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="rounded-lg focus-visible:outline-2 focus-visible:outline-brand">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-medium text-ink/75 hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-brand"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/orcamento"
            className="inline-flex min-h-11 items-center rounded-xl transition active:scale-[0.98] bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Pedir orçamento
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-full text-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-brand md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu"
          className="absolute inset-x-0 top-full border-b border-ink/10 bg-white px-4 pb-4 shadow-[0_16px_32px_rgb(16_38_26/0.12)] md:hidden"
        >
          <ul>
            {nav.map((item) => (
              <li key={item.to} className="border-t border-ink/10">
                <Link
                  to={item.to}
                  className="flex min-h-14 items-center font-display text-lg font-bold text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
