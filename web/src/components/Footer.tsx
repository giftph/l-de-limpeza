import { Link } from 'react-router';
import { company, whatsappUrl } from '../lib/company';

export function Footer() {
  return (
    // Extra bottom padding on mobile so the floating WhatsApp button never covers content.
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 pt-6 pb-24 text-sm sm:flex-row sm:items-center sm:justify-between sm:pb-6">
        <div>
          <p className="font-semibold">{company.name}</p>
          <p className="text-white/80">{company.city}</p>
          <p className="text-white/80">CNPJ {company.cnpj}</p>
        </div>
        <div className="flex flex-col gap-1 sm:items-end">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-lime underline-offset-4 hover:underline"
          >
            WhatsApp {company.whatsappDisplay}
          </a>
          <Link to="/privacidade" className="text-white/80 underline-offset-4 hover:underline">
            Política de privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
