'use client';
import {
  RadioGroup as AriaRadioGroup,
  RadioField,
  RadioButton,
  type RadioGroupProps as AriaRadioGroupProps,
  type ValidationResult,
  type RadioFieldProps,
} from 'react-aria-components/RadioGroup';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Label, FieldError, Description } from '../Form/Form';
import './RadioGroup.css';
import '../utilities.css';

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, 'children'> {
  children?: React.ReactNode;
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

/** Groups radio options for selecting one value. */
export const RadioGroup = ({
  label,
  description,
  errorMessage,
  children,
  ...props
}: Readonly<RadioGroupProps>) => {
  return (
    <AriaRadioGroup {...props}>
      <Label>{label}</Label>
      <div className='radio-items'>{children}</div>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaRadioGroup>
  );
};

export interface RadioProps extends RadioFieldProps {
  description?: string;
}

export const Radio = (props: Readonly<RadioProps>) => {
  return (
    <RadioField {...props}>
      <RadioButton>
        {composeRenderProps(props.children, (children) => (
          <>
            <div className='indicator' />
            {children}
          </>
        ))}
      </RadioButton>
      {props.description && <Description>{props.description}</Description>}
    </RadioField>
  );
};
