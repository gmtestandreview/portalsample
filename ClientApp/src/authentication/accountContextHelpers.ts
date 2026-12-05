import type {
  AccountContextState,
  AccountDispatchContextValue,
  AccountStateContextValue,
} from './accountContext';

export const mergeCompleteAccountContext = (
  state: AccountStateContextValue | null,
  dispatch: AccountDispatchContextValue | null,
): AccountContextState | null =>
  state && dispatch ? { ...state, ...dispatch } : null;
