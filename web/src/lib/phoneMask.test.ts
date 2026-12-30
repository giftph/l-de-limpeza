import { describe, expect, it } from 'vitest';
import { maskPhone } from './phoneMask';

describe('maskPhone', () => {
  it.each([
    ['', ''],
    ['6', '(6'],
    ['62', '(62'],
    ['629', '(62) 9'],
    ['6298888', '(62) 9888-8'],
    ['6233334444', '(62) 3333-4444'],
    ['62988887777', '(62) 9 8888-7777'],
    ['(62) 9 8888-77779999', '(62) 9 8888-7777'],
  ])('%s -> %s', (input, expected) => {
    expect(maskPhone(input)).toBe(expected);
  });
});
