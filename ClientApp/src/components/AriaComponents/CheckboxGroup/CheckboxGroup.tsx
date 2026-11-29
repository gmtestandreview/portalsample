'use client';
import {
  CheckboxGroup as AriaCheckboxGroup,
  type CheckboxGroupProps as AriaCheckboxGroupProps,
  type ValidationResult,
} from 'react-aria-components/CheckboxGroup';
import { Label, FieldError, Description } from '../Form/Form';
import './CheckboxGroup.css';

export interface CheckboxGroupProps extends Omit<
  AriaCheckboxGroupProps,
  'children'
> {
  children?: React.ReactNode;
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  orientation?: 'horizontal' | 'vertical';
}

/** Groups related checkboxes under a shared label and description. */
export const CheckboxGroup = ({
  label,
  description,
  errorMessage,
  children,
  orientation = 'vertical',
  ...props
}: Readonly<CheckboxGroupProps>) => {
  return (
    <AriaCheckboxGroup {...props} data-orientation={orientation}>
      {label && <Label>{label}</Label>}
      <div className='checkbox-items'>{children}</div>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaCheckboxGroup>
  );
};
