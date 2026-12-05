export const runIfRequestActive = (signal: AbortSignal, action: () => void) => {
  if (signal.aborted) return;
  action();
};
