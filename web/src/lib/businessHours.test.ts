import { describe, expect, it } from 'vitest';
import { getOpenStatus } from './businessHours';

// Dates in Brasília time (UTC-03:00). 2026-12-28 is a Monday.
const at = (iso: string) => new Date(`${iso}-03:00`);

describe('getOpenStatus', () => {
  it('is open on a weekday afternoon', () => {
    expect(getOpenStatus(at('2026-12-28T14:00:00'))).toEqual({
      open: true,
      message: 'Aberto agora, até 18:00',
    });
  });

  it('opens at 07:00 and closes at 18:00 sharp', () => {
    expect(getOpenStatus(at('2026-12-28T07:00:00')).open).toBe(true);
    expect(getOpenStatus(at('2026-12-28T18:00:00')).open).toBe(false);
  });

  it('says it opens today before 07:00', () => {
    expect(getOpenStatus(at('2026-12-28T06:30:00')).message).toBe(
      'Fechado agora. Abre hoje às 07:00',
    );
  });

  it('says it opens tomorrow after closing', () => {
    expect(getOpenStatus(at('2026-12-28T19:00:00')).message).toBe(
      'Fechado agora. Abre amanhã às 07:00',
    );
  });

  it('closes at noon on Saturday', () => {
    expect(getOpenStatus(at('2027-01-02T11:59:00')).message).toBe('Aberto agora, até 12:00');
    expect(getOpenStatus(at('2027-01-02T12:00:00')).open).toBe(false);
  });

  it('skips Sunday and points to Monday', () => {
    expect(getOpenStatus(at('2027-01-02T15:00:00')).message).toBe(
      'Fechado agora. Abre segunda às 07:00',
    );
    expect(getOpenStatus(at('2027-01-03T10:00:00')).message).toBe(
      'Fechado agora. Abre amanhã às 07:00',
    );
  });
});
