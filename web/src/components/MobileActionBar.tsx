import { MessageCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { defaultWhatsappMessage, whatsappUrl } from '../lib/company';
import { findServiceBySlug, serviceWhatsappMessage } from '../lib/services';

// Thumb-reach actions on phones. On a service page both actions carry that service.
export function MobileActionBar() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/orcamento')) return null; // the form has its own submit button

  const slug = pathname.startsWith('/servicos/') ? pathname.split('/')[2] : undefined;
  const service = findServiceBySlug(slug);
  const quoteUrl = service ? `/orcamento?servico=${service.id}` : '/orcamento';
  const message = service ? serviceWhatsappMessage(service) : defaultWhatsappMessage;

  return (
    <nav
      aria-label="Ações rápidas"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-ink/10 bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(16_38_26/0.12)] md:hidden"
    >
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl transition active:scale-[0.98] bg-brand font-semibold text-white active:bg-brand-dark"
      >
        <MessageCircle aria-hidden="true" className="size-5" />
        WhatsApp
      </a>
      <Link
        to={quoteUrl}
        className="flex min-h-12 items-center justify-center rounded-xl transition active:scale-[0.98] bg-lime font-semibold text-ink active:bg-lime/80"
      >
        Pedir orçamento
      </Link>
    </nav>
  );
}
