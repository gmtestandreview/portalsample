import { describe, expect, it } from 'vitest';
import { removeSupplementaryPlaneCharacters } from '@/utils/removeSupplementaryPlaneCharacters';

// function suite titles are required by vitest/prefer-describe-function-title.
describe(removeSupplementaryPlaneCharacters, () => {
  it('preserves BMP characters and removes supplementary-plane characters', () => {
    expect.hasAssertions();

    expect(removeSupplementaryPlaneCharacters('NMI 😀 portal')).toBe(
      'NMI  portal',
    );
  });

  it('preserves lone surrogates because they are not supplementary-plane code points', () => {
    expect.hasAssertions();

    expect(removeSupplementaryPlaneCharacters('A\uD83DB\uDE00')).toBe(
      'A\uD83DB\uDE00',
    );
  });

  it('returns an empty string unchanged', () => {
    expect.hasAssertions();

    expect(removeSupplementaryPlaneCharacters('')).toBe('');
  });
});
