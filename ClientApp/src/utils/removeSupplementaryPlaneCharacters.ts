/**
 * Removes characters outside the Basic Multilingual Plane. String iteration
 * yields one code point per step, so astral characters (two UTF-16 units) are
 * dropped while BMP characters and lone surrogates are preserved.
 */
export const removeSupplementaryPlaneCharacters = (value: string): string =>
  Array.from(value)
    .filter((character) => character.length === 1)
    .join('');
