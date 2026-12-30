import { Outlet } from 'react-router';
import { isDemoMode } from '../lib/env';
import { DemoBanner } from './DemoBanner';
import { Footer } from './Footer';
import { Header } from './Header';
import { WhatsAppButton } from './WhatsAppButton';

type LayoutProps = {
  demo?: boolean;
};

export function Layout({ demo = isDemoMode }: LayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      {demo && <DemoBanner />}
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
