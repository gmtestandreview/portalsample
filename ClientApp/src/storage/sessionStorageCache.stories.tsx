import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import LocalStorageCache from './localStorageCache';
import SessionStorageCache from './sessionStorageCache';
import type { StorageCache } from './types';

const verifyReadPaths = async (cache: StorageCache, store: Storage) => {
  await expect(cache.getItem('missing')).toBeUndefined();
  store.setItem('empty', '');
  await expect(cache.getItem('empty')).toBeUndefined();

  store.setItem('plain', JSON.stringify({ value: 4 }));
  await expect(cache.getItem('plain')).toEqual({ value: 4 });
  await expect(cache.getItem('plain', (value) => JSON.stringify(value))).toBe(
    '{"value":4}',
  );

  store.setItem('malformed', '{');
  await expect(cache.getItem('malformed')).toBeUndefined();
  await expect(store.getItem('malformed')).toBeNull();
};

const verifyWritePaths = async (cache: StorageCache, store: Storage) => {
  cache.setItem({ value: 4 }, 'default-serialization');
  await expect(store.getItem('default-serialization')).toBe(
    JSON.stringify({ value: 4 }),
  );

  cache.setItem(4, 'custom-serialization', (value) => String(value * 2));
  await expect(store.getItem('custom-serialization')).toBe('8');

  cache.removeItem('default-serialization');
  await expect(store.getItem('default-serialization')).toBeNull();
  cache.clear();
  await expect(store).toHaveLength(0);
};

const CacheCoverageStory = () => <div />;

const meta = {
  component: CacheCoverageStory,
  title: 'Storage/sessionStorageCache',
} satisfies Meta<typeof CacheCoverageStory>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ExercisesStorageCache: Story = {
  play: async () => {
    const sessionCache = SessionStorageCache();
    sessionCache.clear();
    await verifyReadPaths(sessionCache, globalThis.sessionStorage);
    await verifyWritePaths(sessionCache, globalThis.sessionStorage);
    await expect(globalThis.sessionStorage).toHaveLength(0);

    const localCache = LocalStorageCache();
    localCache.clear();
    await verifyReadPaths(localCache, globalThis.localStorage);
    await verifyWritePaths(localCache, globalThis.localStorage);
    await expect(globalThis.localStorage).toHaveLength(0);
  },
};
