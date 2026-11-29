'use client';
import {
  Button,
  Input,
  SearchField as AriaSearchField,
  type SearchFieldProps as AriaSearchFieldProps,
  type ValidationResult,
} from 'react-aria-components/SearchField';
import { Label, FieldError, Description } from '../Form/Form';
import { Search, X } from '../NmiIcon';
import { omitUndefined } from '../../../utils/omitUndefined';
import type { Ref } from 'react';
import './SearchField.css';

export interface SearchFieldProps extends AriaSearchFieldProps {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
  ref?: Ref<HTMLInputElement>;
}

/** Provides a text field for entering and clearing a search query. */
export const SearchField = ({
  label,
  description,
  errorMessage,
  placeholder,
  ref,
  ...props
}: Readonly<SearchFieldProps>) => {
  return (
    <AriaSearchField {...props}>
      {label && <Label>{label}</Label>}
      <Search size={18} />
      <Input
        ref={ref}
        {...omitUndefined({ placeholder })}
        className='react-aria-Input inset'
      />
      <Button className='clear-button'>
        <X size={14} />
      </Button>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaSearchField>
  );
};
