// Audit of every link and button on every public page.
import { cleanup, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { services } from './lib/services';
import { routes } from './router';

const PAGES = ['/', '/orcamento', '/privacidade', ...services.map((s) => `/servicos/${s.slug}`)];
const WHATSAPP = 'https://wa.me/5562981784453';
const PHONE = 'tel:+5562981784453';

async function renderPage(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  await screen.findByRole('main');
  // Wait for loaders (service pages) to render their h1.
  await screen.findAllByRole('heading', { level: 1 }).catch(() => []);
}

function accessibleName(el: Element): string {
  return (el.getAttribute('aria-label') ?? el.textContent ?? '').trim();
}

// Renders the target of an internal link and returns what we need to check it.
const targetCache = new Map<string, { notFound: boolean; ids: Set<string> }>();
async function inspectTarget(path: string) {
  const cached = targetCache.get(path);
  if (cached) return cached;
  await renderPage(path);
  const result = {
    notFound: screen.queryByRole('heading', { name: 'Página não encontrada' }) !== null,
    ids: new Set([...document.querySelectorAll('[id]')].map((e) => e.id)),
  };
  cleanup();
  targetCache.set(path, result);
  return result;
}

describe.each(PAGES)('links and buttons on %s', (page) => {
  it('every link works and is accessible', async () => {
    await renderPage(page);
    const links = [...document.querySelectorAll('a[href]')].map((a) => ({
      href: a.getAttribute('href')!,
      name: accessibleName(a),
      target: a.getAttribute('target'),
      rel: a.getAttribute('rel') ?? '',
    }));
    cleanup();

    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
      const where = `${page} -> "${link.name}" (${link.href})`;
      expect(link.name, `link without a name: ${where}`).not.toBe('');

      if (link.target === '_blank') {
        expect(link.rel, `unsafe new tab: ${where}`).toContain('noopener');
      }

      if (link.href.startsWith('https://wa.me/')) {
        expect(link.href.startsWith(WHATSAPP), `wrong WhatsApp number: ${where}`).toBe(true);
        const text = new URL(link.href).searchParams.get('text');
        if (link.href !== WHATSAPP) expect(text, `empty WhatsApp message: ${where}`).toBeTruthy();
        continue;
      }

      if (link.href.startsWith('tel:')) {
        expect(link.href, `wrong phone number: ${where}`).toBe(PHONE);
        continue;
      }

      expect(link.href.startsWith('/'), `unexpected external link: ${where}`).toBe(true);
      const url = new URL(link.href, 'http://site.test');
      const target = await inspectTarget(url.pathname);
      expect(target.notFound, `broken internal link: ${where}`).toBe(false);

      if (url.hash) {
        expect(target.ids.has(url.hash.slice(1)), `missing anchor: ${where}`).toBe(true);
      }
      const serviceId = url.searchParams.get('servico');
      if (serviceId) {
        expect(
          services.some((s) => s.id === serviceId),
          `unknown service in link: ${where}`,
        ).toBe(true);
      }
    }
  });

  it('every button has a name and an explicit type', async () => {
    await renderPage(page);
    for (const button of document.querySelectorAll('button')) {
      expect(accessibleName(button), `button without a name on ${page}`).not.toBe('');
      expect(button.getAttribute('type'), `button without type on ${page}`).toBeTruthy();
    }
  });
});
