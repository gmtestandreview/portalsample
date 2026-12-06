export interface SearchBoxProps {
  /** Additional classes applied to the search form group. */
  containerClassName?: string;
  /** Additional classes applied to the search input group. */
  className?: string;
  /** Receives the submitted search text, or `undefined` when cleared. */
  onSearchSubmit: (searchValue?: string) => void;
  /** Initial text displayed in the search input. */
  initialSearchValue?: string;
  /** Placeholder text displayed while the search input is empty. */
  placeholder?: string;
}
