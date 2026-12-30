import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { HowItWorks } from './HowItWorks';

function stepCard(title: string) {
  return screen.getByRole('heading', { name: title }).closest('li') as HTMLElement;
}

describe('HowItWorks', () => {
  it('shows the new request detail and the evaluation text', () => {
    render(<HowItWorks />);
    expect(
      within(stepCard('Você pede o orçamento')).getByText('Mande um vídeo ou agende uma visita'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Nossa equipe analisa o grau de sujidade e os tipos de equipamentos e materiais necessários.',
      ),
    ).toBeInTheDocument();
  });

  it('shows 3 quote details and reveals the rest with "Ver mais"', async () => {
    const user = userEvent.setup();
    render(<HowItWorks />);
    const card = stepCard('Entregamos o orçamento');

    expect(within(card).getAllByRole('listitem')).toHaveLength(3);
    expect(within(card).getByText('Mão de obra')).toBeInTheDocument();
    expect(within(card).queryByText('Itens do serviço descritos')).not.toBeInTheDocument();

    const button = within(card).getByRole('button', { name: /Ver mais/ });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await user.click(button);

    expect(within(card).getAllByRole('listitem')).toHaveLength(4);
    expect(within(card).getByText('Itens do serviço descritos')).toBeInTheDocument();
    expect(within(card).getByRole('button', { name: /Ver menos/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  it('has no "Ver mais" button on cards with 3 details or fewer', () => {
    render(<HowItWorks />);
    expect(within(stepCard('Você pede o orçamento')).queryByRole('button')).not.toBeInTheDocument();
  });
});
