import { Outlet, ScrollRestoration } from 'react-router';
import { isDemoMode } from '../lib/env';
import { DemoBanner } from './DemoBanner';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileActionBar } from './MobileActionBar';
import { WhatsAppButton } from './WhatsAppButton';

type LayoutProps = {
  demo?: boolean;
};

export function Layout({ demo = isDemoMode }: LayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      {demo && <DemoBanner />}
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileActionBar />
      <ScrollRestoration />
    </div>
  );
}
