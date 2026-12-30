import { render, screen, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { routes } from '../router';
import { Layout } from './Layout';

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

describe('Layout', () => {
  it('renders the logo and the WhatsApp link', () => {
    renderAt('/');
    expect(screen.getByRole('img', { name: 'L de Limpeza' })).toBeInTheDocument();
    expect(
      within(screen.getByRole('contentinfo')).getByRole('link', {
        name: 'WhatsApp (62) 9 8178-4453',
      }),
    ).toHaveAttribute('href', 'https://wa.me/5562981784453');
    for (const link of screen.getAllByRole('link', { name: 'Falar no WhatsApp' })) {
      expect(link).toHaveAttribute(
        'href',
        expect.stringContaining('https://wa.me/5562981784453?text='),
      );
    }
  });

  it('shows the not found page for unknown paths', () => {
    renderAt('/nao-existe');
    expect(screen.getByRole('heading', { name: 'Página não encontrada' })).toBeInTheDocument();
  });

  it('shows the demo banner only in demo mode', () => {
    const router = createMemoryRouter([{ path: '/', element: <Layout demo /> }]);
    render(<RouterProvider router={router} />);
    expect(screen.getByRole('status')).toHaveTextContent('Ambiente de demonstração');
  });

  it('hides the demo banner outside demo mode', () => {
    renderAt('/');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
