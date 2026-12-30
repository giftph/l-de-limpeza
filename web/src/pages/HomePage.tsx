import { ContactBand } from '../components/home/ContactBand';
import { ServiceList } from '../components/home/ServiceList';
import { ServiceMarquee } from '../components/home/ServiceMarquee';
import { HowItWorks } from '../components/home/HowItWorks';
import { WipeHero } from '../components/home/WipeHero';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export function HomePage() {
  useDocumentMeta(
    'L de Limpeza | Limpeza profissional em Goiânia e região',
    'Limpeza pós obra, limpeza industrial, galpões, imóveis desocupados e pré e pós mudança em Goiânia e região. Peça seu orçamento.',
  );

  return (
    <>
      <WipeHero />
      <ServiceMarquee />
      <ServiceList />
      <HowItWorks />
      <ContactBand />
    </>
  );
}
