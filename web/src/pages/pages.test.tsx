import { render, screen, waitFor, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { services } from '../lib/services';
import { routes } from '../router';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

describe('HomePage', () => {
  it('lists all services with a quote link each', () => {
    renderAt('/');
    const section = screen
      .getByRole('heading', { name: 'Serviços' })
      .closest('section') as HTMLElement;
    expect(within(section).getAllByRole('listitem')).toHaveLength(services.length);
    for (const service of services) {
      expect(within(section).getByText(service.name)).toBeInTheDocument();
    }
    const links = within(section).getAllByRole('link', {
      name: 'Pedir orçamento deste serviço',
      hidden: true,
    });
    expect(links.map((l) => l.getAttribute('href'))).toEqual(
      services.map((s) => `/orcamento?servico=${s.id}`),
    );
  });

  it('shows the live open status', () => {
    renderAt('/');
    const contact = screen
      .getByRole('heading', { name: 'Fale com a gente' })
      .closest('section') as HTMLElement;
    expect(within(contact).getByText(/^(Aberto agora|Fechado agora)/)).toBeInTheDocument();
  });

  it('shows how it works, contact and business hours', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Como funciona' })).toBeInTheDocument();
    const contact = screen
      .getByRole('heading', { name: 'Fale com a gente' })
      .closest('section') as HTMLElement;
    expect(within(contact).getByText('Segunda a sexta: 07:00 às 18:00')).toBeInTheDocument();
    expect(within(contact).getByText('Sábado: 07:00 às 12:00')).toBeInTheDocument();
  });

  it('links the quote CTA to /orcamento', () => {
    renderAt('/');
    const ctas = screen.getAllByRole('link', { name: 'Pedir orçamento' });
    expect(ctas.length).toBeGreaterThan(0);
    for (const cta of ctas) expect(cta).toHaveAttribute('href', '/orcamento');
  });

  it('sets the page title', async () => {
    renderAt('/');
    await waitFor(() => expect(document.title).toContain('Senador Canedo'));
  });
});

describe('PrivacyPage', () => {
  it('names the data controller with CNPJ', () => {
    renderAt('/privacidade');
    expect(screen.getByRole('heading', { name: 'Política de privacidade' })).toBeInTheDocument();
    const article = screen.getByRole('article');
    expect(within(article).getByText(/CNPJ 18\.111\.733\/0001-69/)).toBeInTheDocument();
  });

  it('explains how to request deletion via WhatsApp', () => {
    renderAt('/privacidade');
    const section = screen
      .getByRole('heading', { name: 'Como pedir a exclusão dos seus dados' })
      .closest('section') as HTMLElement;
    expect(within(section).getByRole('link')).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/5562981784453?text='),
    );
  });
});
