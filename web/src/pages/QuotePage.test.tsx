import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { services } from '../lib/services';
import { routes } from '../router';

function renderAt(path = '/orcamento') {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

function mockFetch(status: number, body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    }),
  );
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Nome'), 'Maria Teste');
  await user.type(screen.getByLabelText('WhatsApp com DDD'), '62988887777');
  await user.selectOptions(screen.getByLabelText('Serviço'), services[1]!.id);
  await user.selectOptions(screen.getByLabelText('Tipo de imóvel'), 'Apartamento');
  await user.type(screen.getByLabelText(/Área aproximada/), '70');
  await user.type(screen.getByLabelText('Bairro'), 'Centro');
  await user.click(screen.getByRole('checkbox'));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('QuotePage', () => {
  it('preselects the service from the URL', async () => {
    const s = services[2]!;
    renderAt(`/orcamento?servico=${s.id}`);
    expect(await screen.findByLabelText('Serviço')).toHaveValue(s.id);
  });

  it('masks the phone while typing', async () => {
    const user = userEvent.setup();
    renderAt();
    const phone = await screen.findByLabelText('WhatsApp com DDD');
    await user.type(phone, '62988887777');
    expect(phone).toHaveValue('(62) 9 8888-7777');
  });

  it('shows field errors and does not submit an empty form', async () => {
    const fetchMock = mockFetch(201, { id: 'x' });
    const user = userEvent.setup();
    renderAt();
    await user.click(await screen.findByRole('button', { name: 'Enviar pedido' }));

    expect(await screen.findByText('Informe seu nome')).toBeInTheDocument();
    expect(screen.getByText('Escolha um serviço', { selector: 'p' })).toBeInTheDocument();
    expect(screen.getByText('É preciso aceitar para enviar o pedido')).toBeInTheDocument();
    expect(screen.getByLabelText('Nome')).toHaveAttribute('aria-invalid', 'true');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('sends normalized data and shows the confirmation', async () => {
    const fetchMock = mockFetch(201, { id: 'abcd1234-0000-4000-8000-000000000000' });
    const user = userEvent.setup();
    renderAt();
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Enviar pedido' }));

    expect(await screen.findByRole('heading', { name: 'Pedido recebido!' })).toBeInTheDocument();
    expect(screen.getByText('ABCD1234')).toBeInTheDocument();

    // Last step: the customer sends the full request to the company on WhatsApp.
    const whatsapp = screen.getByRole('link', { name: 'Enviar pelo WhatsApp' });
    const message = new URL(whatsapp.getAttribute('href')!).searchParams.get('text')!;
    expect(whatsapp.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/5562981784453\?/);
    expect(message).toContain('Pedido: ABCD1234');
    expect(message).toContain('Nome: Maria Teste');
    expect(message).toContain(`Serviço: ${services[1]!.name}`);
    expect(message).toContain('Imóvel: Apartamento, 70 m²');
    expect(message).toContain('Bairro: Centro');

    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toMatch(/\/public\/quote-requests$/);
    expect(JSON.parse(init.body)).toMatchObject({
      name: 'Maria Teste',
      phone: '5562988887777',
      serviceId: services[1]!.id,
      propertyType: 'Apartamento',
      areaM2: 70,
      neighborhood: 'Centro',
      consent: true,
    });
  });

  it('shows API field errors next to the fields', async () => {
    mockFetch(400, { error: 'validation', fields: { serviceId: 'Escolha um serviço' } });
    const user = userEvent.setup();
    renderAt();
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Enviar pedido' }));

    expect(await screen.findByText('Escolha um serviço', { selector: 'p' })).toBeInTheDocument();
  });

  it('keeps the typed data and explains what to do when sending fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    const user = userEvent.setup();
    renderAt();
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Enviar pedido' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Sem conexão com o servidor');
    expect(screen.getByLabelText('Nome')).toHaveValue('Maria Teste');
  });

  it('tells the visitor to wait when rate limited', async () => {
    mockFetch(429, { error: 'rate_limit' });
    const user = userEvent.setup();
    renderAt();
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Enviar pedido' }));

    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent('muitos pedidos seguidos'),
    );
  });
});
