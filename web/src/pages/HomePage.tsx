import { ContactBand } from '../components/home/ContactBand';
import { ServiceList } from '../components/home/ServiceList';
import { ServiceMarquee } from '../components/home/ServiceMarquee';
import { StepsScroller } from '../components/home/StepsScroller';
import { WipeHero } from '../components/home/WipeHero';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export function HomePage() {
  useDocumentMeta(
    'L de Limpeza | Limpeza profissional em Senador Canedo, GO',
    'Limpeza pós obra, pré e pós mudança, comercial, residencial, escritórios e eventos em Senador Canedo, GO. Peça seu orçamento.',
  );

  return (
    <>
      <WipeHero />
      <ServiceMarquee />
      <ServiceList />
      <StepsScroller />
      <ContactBand />
    </>
  );
}
