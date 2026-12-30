import { MessageCircle } from 'lucide-react';
import { defaultWhatsappMessage, whatsappUrl } from '../lib/company';

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-4 bottom-4 z-20 hidden size-14 md:grid place-items-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <MessageCircle aria-hidden="true" className="size-7" />
    </a>
  );
}
