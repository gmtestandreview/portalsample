'use client';
import {
  ComboBox as AriaComboBox,
  type ComboBoxProps as AriaComboBoxProps,
  ComboBoxValue,
  Input,
  type ListBoxItemProps,
  type ListBoxProps,
  type ValidationResult,
} from 'react-aria-components/ComboBox';
import { Group } from 'react-aria-components/Group';
import { Label, FieldError, FieldButton, Description } from '../Form/Form';
import { DropdownItem, DropdownListBox } from '../ListBox/ListBox';
import { Popover } from '../Popover/Popover';
import { ChevronDown } from '../NmiIcon';
import { omitUndefined } from '../../../utils/omitUndefined';
import './ComboBox.css';

export interface ComboBoxProps<T, M extends 'single' | 'multiple'> extends Omit<
  AriaComboBoxProps<T, M>,
  'children'
> {
  label?: string;
  description?: string | null;
  errorMessage?: string | ((validation: ValidationResult) => string);
  children: React.ReactNode | ((item: T) => React.ReactNode);
  placeholder?: string;
}

/** Combines editable text entry with selection from a list of options. */
export const ComboBox = <T, M extends 'single' | 'multiple' = 'single'>({
  label,
  description,
  errorMessage,
  children,
  placeholder,
  ...props
}: Readonly<ComboBoxProps<T, M>>) => {
  // Widened so the comparison below is not narrowed to the generic default.
  const selectionMode: 'single' | 'multiple' | undefined = props.selectionMode;

  return (
    <AriaComboBox {...props}>
      {label && <Label>{label}</Label>}
      {/*
        React Aria's <Group> (not a plain <div>): ComboBox reads the group ref
        through GroupContext and, when it is set, skips the ResizeObserver-driven
        `setMenuWidth` fallback it otherwise runs to size the menu off the bare
        input. That fallback commits state after mount, outside the story's
        act() scope, which is the "update to ComboBoxInner was not wrapped in
        act(...)" warning. With the Group present the popover sizes off the
        group and no post-mount state update happens.
      */}
      <Group className='combobox-field'>
        <Input
          className='react-aria-Input inset'
          {...omitUndefined({ placeholder })}
        />
        <FieldButton>
          <ChevronDown />
        </FieldButton>
      </Group>
      {selectionMode === 'multiple' && (
        <ComboBoxValue placeholder='No items selected' />
      )}
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <Popover hideArrow className='combobox-popover'>
        <ComboBoxListBox>{children}</ComboBoxListBox>
      </Popover>
    </AriaComboBox>
  );
};

export const ComboBoxListBox = <T,>(props: Readonly<ListBoxProps<T>>) => {
  return <DropdownListBox {...props} />;
};

export const ComboBoxItem = (props: Readonly<ListBoxItemProps>) => {
  return <DropdownItem {...props} />;
};
