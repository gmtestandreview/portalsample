'use client';
import {
  ColorField as AriaColorField,
  type ColorFieldProps as AriaColorFieldProps,
  Input,
  type ValidationResult,
} from 'react-aria-components/ColorField';
import { Label, FieldError, Description } from '../Form/Form';
import { omitUndefined } from '../../../utils/omitUndefined';
import './ColorField.css';

export interface ColorFieldProps extends AriaColorFieldProps {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
}

/** Provides a labeled text field for entering a color value. */
export const ColorField = ({
  label,
  description,
  errorMessage,
  placeholder,
  ...props
}: Readonly<ColorFieldProps>) => {
  return (
    <AriaColorField {...props}>
      {label && <Label>{label}</Label>}
      <Input
        className='react-aria-Input inset'
        {...omitUndefined({ placeholder })}
      />
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaColorField>
  );
};
