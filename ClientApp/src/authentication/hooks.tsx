import { use, useMemo } from 'react';
import { AccountStateCtx, AccountDispatchCtx } from './accountContext';

export const useAccountState = () => use(AccountStateCtx);
export const useAccountDispatch = () => use(AccountDispatchCtx);

const useAccountContext = () => {
  const state = use(AccountStateCtx);
  const dispatch = use(AccountDispatchCtx);
  // Keep the merged object referentially stable across renders so effects
  // and memo dependencies keyed on it don't re-fire when state/dispatch
  // themselves haven't changed.
  return useMemo(() => {
    if (!state && !dispatch) return null;
    return { ...state, ...dispatch };
  }, [state, dispatch]);
};

export default useAccountContext;
