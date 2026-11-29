'use client';
import {
  type ListBoxItemProps,
  Select as AriaSelect,
  type SelectProps as AriaSelectProps,
  SelectValue,
  type ValidationResult,
  type ListBoxProps,
} from 'react-aria-components/Select';
import { Button } from '../Button/Button';
import { DropdownItem, DropdownListBox } from '../ListBox/ListBox';
import { ChevronDown } from '../NmiIcon';
import { Popover } from '../Popover/Popover';
import { Label, FieldError, Description } from '../Form/Form';
import { omitUndefined } from '../../../utils/omitUndefined';
import './Select.css';

export interface SelectProps<T, M extends 'single' | 'multiple'> extends Omit<
  AriaSelectProps<T, M>,
  'children'
> {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
  items?: Iterable<T>;
  children: React.ReactNode | ((item: T) => React.ReactNode);
}

/** Lets users choose one or more values from a list of options. */
export const Select = <T, M extends 'single' | 'multiple' = 'single'>({
  label,
  description,
  errorMessage,
  children,
  items,
  placeholder,
  ...props
}: Readonly<SelectProps<T, M>>) => {
  return (
    <AriaSelect {...props} {...omitUndefined({ placeholder })}>
      {label && <Label>{label}</Label>}
      <Button>
        <SelectValue />
        <ChevronDown />
      </Button>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <Popover hideArrow className='select-popover'>
        <SelectListBox {...omitUndefined({ items })}>{children}</SelectListBox>
      </Popover>
    </AriaSelect>
  );
};

export const SelectListBox = <T,>(props: Readonly<ListBoxProps<T>>) => {
  return <DropdownListBox {...props} />;
};

export const SelectItem = (props: Readonly<ListBoxItemProps>) => {
  return <DropdownItem {...props} />;
};
