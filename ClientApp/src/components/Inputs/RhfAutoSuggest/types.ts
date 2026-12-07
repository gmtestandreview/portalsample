import type { ReactNode } from 'react';

export interface AutoSuggestOption<T = unknown> {
  /** Unique key used to identify this option in the results list. */
  id: string;
  /** Text shown for the option and announced by the results list. */
  displayText: string;
  /** Typed value associated with the option for the selection callback. */
  value: T;
}

export interface AutoSuggestProps<T = unknown> {
  /** Currently not applied by `RhfAutoSuggest`; the input id is derived from `name`. */
  id?: string;
  /** React Hook Form name used for field validation and accessibility wiring. */
  name: string;
  /** Visible label for the search field. */
  label: ReactNode;
  /** Loads matching options for a search term after it exceeds two characters. */
  getOptions: (term: string) => Promise<AutoSuggestOption<T>[]>;
  /** Handles a selected option; called without an option when the search is cleared. */
  onSelectedOption: (option?: AutoSuggestOption<T>) => void | Promise<void>;
  /** Selected display text used to initialize and restore the search field. */
  selectedOption?: string | null;
  /** Contextual help content displayed with the search field. */
  inlineHelp?: ReactNode;
  /** Placeholder text shown while the search field is empty. */
  placeholder?: string;
  [key: string]: unknown;
}

export interface AutoSuggestContainerProps<T = unknown> {
  id?: string;
  name: string;
  label: ReactNode;
  options: AutoSuggestOption<T>[];
  noResult?: boolean;
  noResultMessage?: ReactNode;
  error?: boolean;
  errorMessage?: ReactNode;
  loading?: boolean;
  loadingMessage?: ReactNode;
  searchTerm?: string | null;
  onSearchTermChange: (term: string) => void | Promise<void>;
  onCancel: () => void;
  onSelectedOption: (option: AutoSuggestOption<T>) => void | Promise<void>;
  inlineHelp?: ReactNode;
  placeholder?: string;
}

export interface AutoSuggestOptionProps<
  T = unknown,
> extends AutoSuggestOption<T> {
  /** Id of the currently selected option, used to highlight it in the list. */
  selected?: string;
  /** Overrides the option's accessible name. */
  ariaLabel?: string;
}

export interface AutoSuggestOptionsProps<T = unknown> {
  id?: string;
  options: AutoSuggestOption<T>[];
  selectedOptionId?: string;
  /**
   * Only for use outside a `ComboBox`. Nested, React Aria labels the popup
   * from the ComboBox's own `Label`, and supplying a name here would be
   * announced in front of it.
   */
  'aria-label'?: string;
}
