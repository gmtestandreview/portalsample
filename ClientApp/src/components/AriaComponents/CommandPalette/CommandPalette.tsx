'use client';
import {
  Autocomplete as AriaAutocomplete,
  type AutocompleteProps as AriaAutocompleteProps,
  useFilter,
} from 'react-aria-components/Autocomplete';
import { type MenuProps as AriaMenuProps } from 'react-aria-components/Menu';
import { Dialog } from 'react-aria-components/Dialog';
import { Menu } from '../Menu/Menu';
import { SearchField } from '../SearchField/SearchField';
import { Modal } from '../modal/Modal';
import { useCallback, useEffect } from 'react';
import './CommandPalette.css';

export interface CommandPaletteProps<T>
  extends Omit<AriaAutocompleteProps, 'children'>, AriaMenuProps<T> {
  isOpen: boolean;
  onOpenChange: (isOpen?: boolean) => void;
}

export const CommandPalette = <T,>(props: Readonly<CommandPaletteProps<T>>) => {
  const { isOpen, onOpenChange } = props;
  const { contains } = useFilter({ sensitivity: 'base' });
  const focusSearchInput = useCallback((input: HTMLInputElement | null) => {
    if (input) {
      queueMicrotask(() => {
        input.focus();
      });
    }
  }, []);

  useEffect(() => {
    const isMacUA = /mac(os|intosh)/i.test(navigator.userAgent);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'j' && (isMacUA ? e.metaKey : e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onOpenChange(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onOpenChange]);

  return (
    <Modal isDismissable isOpen={isOpen} onOpenChange={onOpenChange}>
      <Dialog aria-label='Command palette' className='command-palette-dialog'>
        <AriaAutocomplete disableVirtualFocus filter={contains} {...props}>
          <SearchField
            ref={focusSearchInput}
            aria-label='Search commands'
            placeholder='Search commands'
          />
          <Menu {...props} renderEmptyState={() => 'No results found.'} />
        </AriaAutocomplete>
      </Dialog>
    </Modal>
  );
};
