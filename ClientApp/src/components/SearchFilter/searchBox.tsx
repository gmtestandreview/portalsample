import { useRef, useState } from 'react';
import {
  Button,
  Input,
  SearchField as AriaSearchField,
} from 'react-aria-components';
import type { SearchBoxProps } from './searchBoxProps';

/** Renders the dashboard search field and submits its current keyword. */
const SearchBox = (props: Readonly<SearchBoxProps>) => {
  const {
    containerClassName = '',
    className = '',
    onSearchSubmit,
    initialSearchValue = '',
    placeholder = '',
  } = props;
  const [searchValue, setSearchValue] = useState(initialSearchValue);
  const inputRef = useRef<HTMLInputElement>(null);

  const clearSearch = () => {
    setSearchValue('');
    onSearchSubmit(undefined);
    inputRef.current?.focus();
  };

  const updateSearchValue = (value: string) => {
    if (value.length === 0) {
      clearSearch();
      return;
    }
    setSearchValue(value);
  };

  return (
    <AriaSearchField
      id='dash-search'
      className={`form-field-container ${containerClassName} ${searchValue ? 'active' : ''}`}
      value={searchValue}
      onChange={updateSearchValue}
      onSubmit={onSearchSubmit}
      aria-label='Type keyword and press Enter key to search.'
      autoComplete='off'
      data-pii='SearchBox'
    >
      <div className={`input-group ${className}`}>
        <span
          id='search-icon'
          className='input-group-text border-0'
          aria-hidden='true'
        >
          <i className='icon-search text-primary' aria-hidden='true' />
        </span>
        <Input
          ref={inputRef}
          id='dash-search-input'
          className='-mb-0 px-0 outline-0 border-0'
          placeholder={placeholder}
          aria-label='Type keyword and press Enter key to search.'
        />
        {searchValue && (
          <Button
            type='button'
            aria-label='Clear keyword'
            data-testid='clear-search-button'
            className='btn btn-tertiary ms-md-auto'
          >
            <i className='icon-close me-1' aria-hidden='true' />
            <span className='visually-hidden'>Clear keyword</span>
          </Button>
        )}
      </div>
    </AriaSearchField>
  );
};

export default SearchBox;
