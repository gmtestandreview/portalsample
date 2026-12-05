import type { Dispatch, MouseEvent, SetStateAction } from 'react';

export const jumpToDocumentsTab = (
  event: MouseEvent<HTMLButtonElement>,
  setActiveTab: Dispatch<SetStateAction<string>>,
) => {
  event.stopPropagation();
  const params = new URLSearchParams(globalThis.location.search);
  params.set('tab', 'documents');
  const newUrl = `${globalThis.location.pathname}?${params.toString()}`;
  globalThis.history.pushState({}, '', newUrl);
  globalThis.scrollTo(0, 0);
  setActiveTab('documents');
};
