import { describe, expect, it } from 'vitest';
import { getOpenStatus } from './businessHours';

// Dates in Brasília time (UTC-03:00). 2026-12-28 is a Monday, 2027-01-01 a Friday.
const at = (iso: string) => new Date(`${iso}-03:00`);

describe('getOpenStatus', () => {
  it('is open on a weekday afternoon', () => {
    expect(getOpenStatus(at('2026-12-28T14:00:00'))).toEqual({
      open: true,
      message: 'Aberto agora, até 18:00',
    });
  });

  it('opens at 08:00 and closes at 18:00 sharp', () => {
    expect(getOpenStatus(at('2026-12-28T07:59:00')).open).toBe(false);
    expect(getOpenStatus(at('2026-12-28T08:00:00')).open).toBe(true);
    expect(getOpenStatus(at('2026-12-28T18:00:00')).open).toBe(false);
  });

  it('says it opens today before 08:00', () => {
    expect(getOpenStatus(at('2026-12-28T07:30:00')).message).toBe(
      'Fechado agora. Abre hoje às 08:00',
    );
  });

  it('says it opens tomorrow after closing on a weekday', () => {
    expect(getOpenStatus(at('2026-12-28T19:00:00')).message).toBe(
      'Fechado agora. Abre amanhã às 08:00',
    );
  });

  it('is closed all Saturday and points to Monday', () => {
    expect(getOpenStatus(at('2027-01-02T10:00:00'))).toEqual({
      open: false,
      message: 'Fechado agora. Abre segunda às 08:00',
    });
  });

  it('points to Monday after closing on Friday', () => {
    expect(getOpenStatus(at('2027-01-01T18:30:00')).message).toBe(
      'Fechado agora. Abre segunda às 08:00',
    );
  });

  it('points to tomorrow on Sunday', () => {
    expect(getOpenStatus(at('2027-01-03T10:00:00')).message).toBe(
      'Fechado agora. Abre amanhã às 08:00',
    );
  });
});
