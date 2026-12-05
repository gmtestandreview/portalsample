import { describe, expect, it } from 'vitest';
import LocalStorageCache from '../../../ClientApp/src/storage/localStorageCache';

interface StoredPayload {
  id: number;
}

describe('localStorageCache', () => {
  const resetStorage = () => {
    globalThis.localStorage.clear();
    globalThis.sessionStorage.clear();
  };

  describe('getItem', () => {
    it('returns undefined for a missing key', () => {
      expect.hasAssertions();

      resetStorage();

      expect(LocalStorageCache().getItem('missing-key')).toBeUndefined();
    });

    it('returns a parsed value and applies the optional deserializer', () => {
      expect.hasAssertions();

      resetStorage();

      globalThis.localStorage.setItem('payload', JSON.stringify({ id: 42 }));

      expect(
        LocalStorageCache().getItem('payload', (value) =>
          String((value as StoredPayload).id),
        ),
      ).toBe('42');
    });

    it('removes malformed JSON and returns undefined', () => {
      expect.hasAssertions();

      resetStorage();

      globalThis.localStorage.setItem('bad-payload', 'not-json{{{');

      expect(LocalStorageCache().getItem('bad-payload')).toBeUndefined();
      expect(globalThis.localStorage.getItem('bad-payload')).toBeNull();
    });

    it('returns undefined for an empty stored value', () => {
      expect.hasAssertions();

      resetStorage();

      globalThis.localStorage.setItem('empty-payload', '');

      expect(LocalStorageCache().getItem('empty-payload')).toBeUndefined();
    });
  });

  describe('setItem', () => {
    it('serializes values and preserves the caller-provided generic type', () => {
      expect.hasAssertions();

      resetStorage();

      const payload: StoredPayload = { id: 42 };
      LocalStorageCache().setItem<StoredPayload>(payload, 'payload');

      expect(globalThis.localStorage.getItem('payload')).toBe(
        JSON.stringify(payload),
      );
      expect(
        LocalStorageCache().getItem<StoredPayload>('payload'),
      ).toStrictEqual(payload);
    });

    it('uses a caller-provided serializer', () => {
      expect.hasAssertions();

      resetStorage();

      LocalStorageCache().setItem({ id: 42 }, 'payload', (value) =>
        String(value.id),
      );

      expect(globalThis.localStorage.getItem('payload')).toBe('42');
    });
  });

  describe('removeItem', () => {
    it('removes existing keys and tolerates missing keys', () => {
      expect.hasAssertions();

      resetStorage();

      globalThis.localStorage.setItem('payload', '"value"');
      LocalStorageCache().removeItem('payload');

      expect(globalThis.localStorage.getItem('payload')).toBeNull();
      expect(() => {
        LocalStorageCache().removeItem('missing-key');
      }).not.toThrow();
    });
  });

  describe('clear', () => {
    it('clears all origin localStorage without changing sessionStorage', () => {
      expect.hasAssertions();

      resetStorage();

      globalThis.localStorage.setItem('payload', '"value"');
      globalThis.localStorage.setItem('other-origin-data', '"keep session"');
      globalThis.sessionStorage.setItem('session-payload', '"value"');
      LocalStorageCache().clear();

      expect(globalThis.localStorage).toHaveLength(0);
      expect(globalThis.sessionStorage.getItem('session-payload')).toBe(
        '"value"',
      );
    });
  });
});
