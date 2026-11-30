import { useState } from 'react';
import useDebounce from '../../Utilities/useDebounce';

export const useDebouncedLookupState = (value: string | undefined) => {
  const [searchTerm, setSearchTerm] = useState(value ?? '');
  const [previousValue, setPreviousValue] = useState(value);
  if (value !== previousValue) {
    setPreviousValue(value);
    setSearchTerm(value ?? '');
  }

  const debouncedTerm = useDebounce(searchTerm, 300);
  const [dismissedTerm, setDismissedTerm] = useState<string>();

  return {
    searchTerm,
    setSearchTerm,
    debouncedTerm,
    dismissedTerm,
    setDismissedTerm,
  };
};
