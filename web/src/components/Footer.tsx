import { Link } from 'react-router';
import { company, whatsappUrl } from '../lib/company';
import { services } from '../lib/services';

const link = 'text-white/75 underline-offset-4 hover:text-white hover:underline';

export function Footer() {
  return (
    // Extra bottom padding on phones so the fixed action bar never covers content.
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-12 pb-32 text-sm sm:grid-cols-[1fr_1.4fr_1fr] md:pb-12">
        <div className="space-y-1">
          <p className="font-display text-lg font-extrabold">{company.name}</p>
          <p className="text-white/75">Atendemos {company.serviceArea}</p>
          <p className="text-white/75">Sede: {company.city}</p>
          <p className="text-white/75">CNPJ {company.cnpj}</p>
        </div>

        <nav aria-label="Serviços">
          <p className="font-semibold">Serviços</p>
          <ul className="mt-3 grid gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/servicos/${s.slug}`} className={link}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-2">
          <p className="font-semibold">Contato</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="block font-semibold text-lime underline-offset-4 hover:underline"
          >
            WhatsApp {company.whatsappDisplay}
          </a>
          {company.hours.map((h) => (
            <p key={h.days} className="text-white/75">
              {h.days}: {h.time}
            </p>
          ))}
          <Link to="/privacidade" className={`${link} block pt-2`}>
            Política de privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
