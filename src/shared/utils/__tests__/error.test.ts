import { getErrorMessage } from '@/shared/utils/error';

describe('error utils', () => {
  it('returns string errors as-is', () => {
    expect(getErrorMessage('Network error')).toBe('Network error');
  });

  it('extracts message from Error', () => {
    expect(getErrorMessage(new Error('Save failed'))).toBe('Save failed');
  });

  it('uses fallback for unknown values', () => {
    expect(getErrorMessage(null, 'Fallback')).toBe('Fallback');
  });
});
