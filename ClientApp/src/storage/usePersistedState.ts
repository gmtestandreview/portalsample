import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import type { Dispatch, SetStateAction } from 'react';
import SessionStorageCache from './sessionStorageCache';

interface PersistedStateStore<T> {
  hasStoredValue: boolean;
  getSnapshot: () => T;
  getServerSnapshot: () => T;
  subscribe: (listener: () => void) => () => void;
  setState: Dispatch<SetStateAction<T>>;
  clear: (revertToInitialValue?: boolean) => void;
}

const isUndefined = (value: unknown) => value === undefined;

const getSessionStorageCache = () =>
  isUndefined(Reflect.get(globalThis, 'sessionStorage'))
    ? undefined
    : SessionStorageCache();

const resolveInitialValue = <T>(initValue: T | (() => T)): T =>
  typeof initValue === 'function' ? (initValue as () => T)() : initValue;

const notifyListeners = (listeners: Set<() => void>) => {
  listeners.forEach((listener) => {
    listener();
  });
};

const createSubscription =
  (listeners: Set<() => void>) => (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

const createSetState =
  <T>(
    getState: () => T,
    updateState: (state: T) => void,
    listeners: Set<() => void>,
  ): Dispatch<SetStateAction<T>> =>
  (nextState) => {
    const state =
      typeof nextState === 'function'
        ? (nextState as (currentState: T) => T)(getState())
        : nextState;
    updateState(state);
    notifyListeners(listeners);
  };

const createClear =
  <T>(
    cache: ReturnType<typeof getSessionStorageCache>,
    storageKey: string,
    initialState: T,
    setState: Dispatch<SetStateAction<T>>,
  ) =>
  (revertToInitialValue = false) => {
    cache?.removeItem(storageKey);
    if (revertToInitialValue) {
      setState(initialState);
    }
  };

const createPersistedStateStore = <T>(
  initialState: T,
  fallbackState: T,
  storageKey: string,
): PersistedStateStore<T> => {
  const cache = getSessionStorageCache();
  const storedValue = cache?.getItem<T>(storageKey);
  let state = storedValue === undefined ? fallbackState : storedValue;
  const listeners = new Set<() => void>();
  const getState = () => state;
  const setState = createSetState(
    getState,
    (nextState) => (state = nextState),
    listeners,
  );

  return {
    hasStoredValue: storedValue !== undefined,
    getSnapshot: getState,
    getServerSnapshot: () => initialState,
    subscribe: createSubscription(listeners),
    setState,
    clear: createClear(cache, storageKey, initialState, setState),
  };
};

function usePersistedState<T>(
  initValue: T | (() => T),
  id: string,
): [T, Dispatch<SetStateAction<T>>, (revertToInitialValue?: boolean) => void] {
  const storageKey = `state:${id}`;
  const [initialState] = useState<T>(() => resolveInitialValue(initValue));
  const previousStateRef = useRef(initialState);
  const store = useMemo(
    () =>
      createPersistedStateStore(
        initialState,
        previousStateRef.current,
        storageKey,
      ),
    [initialState, storageKey],
  );
  const state = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );

  previousStateRef.current = state;
  useEffect(() => {
    if (!store.hasStoredValue || state !== store.getServerSnapshot()) {
      getSessionStorageCache()?.setItem(state, storageKey);
    }
  }, [state, storageKey, store]);

  return [state, store.setState, store.clear];
}

export default usePersistedState;
