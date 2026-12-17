import { describe, expect, it } from 'vitest';
import { formatDay, formatMonth, isReleased } from './dates';

const date = new Date('2026-12-01');

describe('dates', () => {
  it('formats in UTC', () => {
    expect(formatMonth(date)).toBe('12/2026');
    expect(formatDay(date)).toBe('Dec 1, 2026');
  });

  it('shows TBA when there is no date', () => {
    expect(formatMonth()).toBe('TBA');
    expect(formatDay()).toBe('TBA');
  });

  it('knows what is released', () => {
    expect(isReleased(date, new Date('2026-12-01'))).toBe(true);
    expect(isReleased(date, new Date('2026-11-30'))).toBe(false);
    expect(isReleased(undefined)).toBe(false);
  });
});
