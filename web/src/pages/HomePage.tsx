import { ContactBand } from '../components/home/ContactBand';
import { ServiceList } from '../components/home/ServiceList';
import { ServiceMarquee } from '../components/home/ServiceMarquee';
import { HomeHero } from '../components/home/HomeHero';
import { HowItWorks } from '../components/home/HowItWorks';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export function HomePage() {
  useDocumentMeta(
    'L de Limpeza | Limpeza profissional em Senador Canedo, GO',
    'Limpeza pós obra, pré e pós mudança, comercial, residencial e escritórios em Senador Canedo, GO. Peça seu orçamento.',
  );

  return (
    <>
      <HomeHero />
      <ServiceMarquee />
      <ServiceList />
      <HowItWorks />
      <ContactBand />
    </>
  );
}
