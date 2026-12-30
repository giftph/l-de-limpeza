import { render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { services } from '../lib/services';
import { routes } from '../router';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

describe('ServicePage', () => {
  it.each(services.map((s) => [s.slug, s] as const))('renders /servicos/%s', async (slug, s) => {
    renderAt(`/servicos/${slug}`);

    expect(await screen.findByRole('heading', { level: 1, name: s.name })).toBeInTheDocument();
    await waitFor(() => expect(document.title).toContain(s.name));

    const included = screen
      .getByRole('heading', { name: 'O que está incluso' })
      .closest('section')!;
    for (const item of s.includes) {
      expect(within(included as HTMLElement).getByText(item)).toBeInTheDocument();
    }

    const ideal = screen.getByRole('heading', { name: 'Indicado para' }).closest('section')!;
    expect(within(ideal as HTMLElement).getAllByRole('listitem')).toHaveLength(s.idealFor.length);
  });

  it('links the quote buttons to the form with this service', async () => {
    const s = services[1]!;
    renderAt(`/servicos/${s.slug}`);
    await screen.findByRole('heading', { level: 1, name: s.name });

    // Header CTA is the generic form on purpose; check the page content only.
    const quoteLinks = within(screen.getByRole('main')).getAllByRole('link', {
      name: /Pedir orçamento/,
    });
    expect(quoteLinks.length).toBeGreaterThan(0);
    for (const link of quoteLinks) {
      expect(link).toHaveAttribute('href', `/orcamento?servico=${s.id}`);
    }
  });

  it('opens WhatsApp with a message naming the service', async () => {
    const s = services[4]!;
    renderAt(`/servicos/${s.slug}`);
    await screen.findByRole('heading', { level: 1, name: s.name });

    const main = screen.getByRole('main');
    const [whatsapp] = within(main).getAllByRole('link', { name: /WhatsApp/ });
    expect(decodeURIComponent(whatsapp!.getAttribute('href')!)).toContain(s.name.toLowerCase());
  });

  it('lists the other services', async () => {
    const s = services[0]!;
    renderAt(`/servicos/${s.slug}`);
    await screen.findByRole('heading', { level: 1, name: s.name });

    const others = screen.getByRole('heading', { name: 'Outros serviços' }).closest('section')!;
    const links = within(others as HTMLElement).getAllByRole('link');
    expect(links).toHaveLength(services.length - 1);
    expect(links.map((l) => l.getAttribute('href'))).not.toContain(`/servicos/${s.slug}`);
  });

  it('shows the not found page for an unknown service', async () => {
    renderAt('/servicos/nao-existe');
    expect(
      await screen.findByRole('heading', { name: 'Página não encontrada' }),
    ).toBeInTheDocument();
  });
});

describe('service links across the site', () => {
  it('home cards and footer link to every service page', async () => {
    renderAt('/');
    for (const s of services) {
      expect(screen.getByRole('link', { name: `Ver detalhes de ${s.name}` })).toHaveAttribute(
        'href',
        `/servicos/${s.slug}`,
      );
    }
    const footerNav = screen.getByRole('navigation', { name: 'Serviços' });
    expect(within(footerNav).getAllByRole('link')).toHaveLength(services.length);
  });
});
