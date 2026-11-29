'use client';
import {
  Input,
  TextField as AriaTextField,
  TextArea as AriaTextArea,
  type TextFieldProps as AriaTextFieldProps,
  type ValidationResult,
} from 'react-aria-components/TextField';
import { Label, FieldError, Description } from '../Form/Form';
import { omitUndefined } from '../../../utils/omitUndefined';
import './TextField.css';
import type React from 'react';

export interface TextFieldProps<
  T = HTMLInputElement,
> extends AriaTextFieldProps {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
  inputRef?: React.Ref<T>;
  rows?: number;
}

/** Provides a labeled text input with React Aria field behavior. */
export const TextField = ({
  label,
  description,
  errorMessage,
  placeholder,
  inputRef,
  ...props
}: Readonly<TextFieldProps>) => {
  return (
    <AriaTextField {...props}>
      {label && <Label>{label}</Label>}
      <Input
        {...omitUndefined({ ref: inputRef, placeholder })}
        className='react-aria-Input inset'
      />
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaTextField>
  );
};

export const TextArea = ({
  label,
  description,
  errorMessage,
  placeholder,
  inputRef,
  rows,
  ...props
}: Readonly<TextFieldProps<HTMLTextAreaElement>>) => {
  return (
    <AriaTextField {...props}>
      <Label>{label}</Label>
      <AriaTextArea
        ref={inputRef}
        className='react-aria-TextArea inset'
        placeholder={placeholder}
        rows={rows}
      />
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaTextField>
  );
};
