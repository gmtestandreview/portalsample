import type { StorageCache } from './types';

const getItemFromLocalStore = <T>(
  key: string,
  deserialize?: (value: unknown) => T,
): T | undefined => {
  const localStore = globalThis.localStorage;
  const item = localStore.getItem(key);

  if (!item) {
    return undefined;
  }

  try {
    const parsed: unknown = JSON.parse(item);
    return deserialize ? deserialize(parsed) : (parsed as T);
  } catch {
    localStore.removeItem(key);
    return undefined;
  }
};

const setItemInLocalStore = <T>(
  item: T,
  key: string,
  serialize: (value: T) => string = JSON.stringify,
) => {
  const localStore = globalThis.localStorage;
  localStore.setItem(key, serialize(item));
};

const removeItemFromLocalStore = (key: string) => {
  const localStore = globalThis.localStorage;
  localStore.removeItem(key);
};

const clearLocalStore = () => {
  const localStore = globalThis.localStorage;
  localStore.clear();
};

const LocalStorageCache = (): StorageCache => ({
  getItem: getItemFromLocalStore,
  setItem: setItemInLocalStore,
  removeItem: removeItemFromLocalStore,
  clear: clearLocalStore,
});

export default LocalStorageCache;
