import { act, renderHook } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import usePersistedState from '../../../ClientApp/src/storage/usePersistedState';

const STORAGE_KEY = 'state:counter';

const resetStorage = () => {
  globalThis.sessionStorage.clear();
  globalThis.localStorage.clear();
};

const renderCounterWithCleanStorage = () => {
  resetStorage();
  return renderHook(() => usePersistedState(7, 'counter'));
};

const renderCounterAfterUpdate = () => {
  const { result } = renderCounterWithCleanStorage();
  act(() => {
    result.current[1](12);
  });
  return result;
};

describe(usePersistedState, () => {
  it('uses the initial value and persists it to sessionStorage', () => {
    expect.hasAssertions();

    const { result } = renderCounterWithCleanStorage();

    expect(result.current[0]).toBe(7);
    expect(globalThis.sessionStorage.getItem(STORAGE_KEY)).toBe('7');
    expect(globalThis.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('restores a saved value instead of overwriting it with the initial value', () => {
    expect.hasAssertions();

    resetStorage();
    globalThis.sessionStorage.setItem(STORAGE_KEY, '12');
    const { result } = renderHook(() => usePersistedState(7, 'counter'));

    expect(result.current[0]).toBe(12);
    expect(globalThis.sessionStorage.getItem(STORAGE_KEY)).toBe('12');
  });

  it('restores the new key before writing when the id changes', () => {
    expect.hasAssertions();

    resetStorage();

    const { result, rerender } = renderHook(
      ({ id }: { id: string }) => usePersistedState(7, id),
      { initialProps: { id: 'first' } },
    );
    globalThis.sessionStorage.setItem('state:second', '19');
    const setItem = vi.spyOn(globalThis.sessionStorage, 'setItem');
    onTestFinished(() => {
      setItem.mockRestore();
    });

    rerender({ id: 'second' });

    expect(result.current[0]).toBe(19);
    expect(setItem).not.toHaveBeenCalledWith('state:second', '7');
    expect(globalThis.sessionStorage.getItem('state:second')).toBe('19');
  });

  it('evaluates a lazy initial value when no saved value exists', () => {
    expect.hasAssertions();

    resetStorage();
    const initialize = vi.fn<() => number>(() => 7);
    const { result, rerender } = renderHook(() =>
      usePersistedState(initialize, 'counter'),
    );
    rerender();

    expect(result.current[0]).toBe(7);
    expect(initialize).toHaveBeenCalledTimes(1);
  });

  it('persists state updates to sessionStorage', () => {
    expect.hasAssertions();

    const { result } = renderCounterWithCleanStorage();
    act(() => {
      result.current[1](12);
    });

    expect(result.current[0]).toBe(12);
    expect(globalThis.sessionStorage.getItem(STORAGE_KEY)).toBe('12');
  });

  it('removes saved state without resetting the current value by default', () => {
    expect.hasAssertions();

    const result = renderCounterAfterUpdate();
    act(() => {
      result.current[2]();
    });

    expect(result.current[0]).toBe(12);
    expect(globalThis.sessionStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('resets to the initial value and persists it when requested', () => {
    expect.hasAssertions();

    const result = renderCounterAfterUpdate();
    act(() => {
      result.current[2](true);
    });

    expect(result.current[0]).toBe(7);
    expect(globalThis.sessionStorage.getItem(STORAGE_KEY)).toBe('7');
  });

  it('renders the initial value on the server without accessing browser storage', () => {
    expect.hasAssertions();

    resetStorage();

    vi.stubGlobal('sessionStorage', undefined);
    try {
      expect(renderToString(<PersistedStateProbe />)).toContain(
        '<output>7</output>',
      );
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('hydrates with the server value before restoring persisted state', () => {
    expect.hasAssertions();

    const { renderedValue, recoverableErrors } = hydrateSavedState();

    expect(renderedValue).toBe('12');
    expect(recoverableErrors).toHaveLength(0);
  });
});

const hydrateSavedState = () => {
  const markup = resetStorageForServerRendering();
  const container = document.createElement('div');
  const recoverableErrors: unknown[] = [];
  let root: ReturnType<typeof hydrateRoot> | undefined;

  container.innerHTML = markup;
  document.body.append(container);
  globalThis.sessionStorage.setItem('state:server-render', '12');

  try {
    act(() => {
      root = hydrateRoot(container, <PersistedStateProbe />, {
        onRecoverableError: (error: unknown) => {
          recoverableErrors.push(error);
        },
      });
    });

    return {
      renderedValue: container.querySelector('output')?.textContent,
      recoverableErrors,
    };
  } finally {
    const rootToUnmount = root;
    if (rootToUnmount) {
      act(() => {
        rootToUnmount.unmount();
      });
    }
    container.remove();
  }
};

const resetStorageForServerRendering = () => {
  resetStorage();
  vi.stubGlobal('sessionStorage', undefined);
  try {
    return renderToString(<PersistedStateProbe />);
  } finally {
    vi.unstubAllGlobals();
  }
};

const PersistedStateProbe = () => {
  const [state] = usePersistedState(7, 'server-render');

  return <output>{state}</output>;
};
