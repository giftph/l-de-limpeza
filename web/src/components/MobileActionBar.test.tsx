import { render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { services } from '../lib/services';
import { routes } from '../router';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

describe('MobileActionBar', () => {
  it('offers WhatsApp and the generic quote form on the home page', async () => {
    renderAt('/');
    const bar = await screen.findByRole('navigation', { name: 'Ações rápidas' });
    expect(within(bar).getByRole('link', { name: 'Pedir orçamento' })).toHaveAttribute(
      'href',
      '/orcamento',
    );
    expect(within(bar).getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/5562981784453?text='),
    );
  });

  it('carries the service on a service page', async () => {
    const s = services[0]!;
    renderAt(`/servicos/${s.slug}`);
    const bar = await screen.findByRole('navigation', { name: 'Ações rápidas' });
    expect(within(bar).getByRole('link', { name: 'Pedir orçamento' })).toHaveAttribute(
      'href',
      `/orcamento?servico=${s.id}`,
    );
    const href = within(bar).getByRole('link', { name: 'WhatsApp' }).getAttribute('href')!;
    expect(decodeURIComponent(href)).toContain(s.name.toLowerCase());
  });

  it('is hidden on the quote form page', async () => {
    renderAt('/orcamento');
    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByRole('navigation', { name: 'Ações rápidas' })).not.toBeInTheDocument();
  });
});
