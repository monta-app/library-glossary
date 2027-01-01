import { compareCodeUnits } from '../src/compare';

describe('compareCodeUnits', () => {
  it('orders by UTF-16 code unit, upper case and punctuation before lower case', () => {
    const codes = ['fr', 'en_US', 'en', 'Da', 'en-GB', 'en_CA', 'da', 'é', 'z'];

    expect([...codes].sort(compareCodeUnits)).toEqual([
      'Da',
      'da',
      'en',
      'en-GB',
      'en_CA',
      'en_US',
      'fr',
      'z',
      'é',
    ]);
  });

  it('returns 0 for equal strings', () => {
    expect(compareCodeUnits('en', 'en')).toBe(0);
  });
});
