import { formatCurrency, getLocaleTag, parseAmount } from '@/shared/utils/format';

describe('format utils', () => {
  it('formats currency', () => {
    expect(formatCurrency(1234.5, 'USD', 'en-US')).toContain('1,234.50');
  });

  it('parses valid amount', () => {
    expect(parseAmount('12.50')).toBe(12.5);
    expect(parseAmount('12,50')).toBe(12.5);
  });

  it('maps locale tags', () => {
    expect(getLocaleTag('de')).toBe('de-DE');
    expect(getLocaleTag('ru')).toBe('ru-RU');
  });

  it('rejects invalid amount', () => {
    expect(parseAmount('')).toBeNull();
    expect(parseAmount('abc')).toBeNull();
    expect(parseAmount('-5')).toBeNull();
  });
});
