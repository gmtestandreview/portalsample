'use client';
import { Form as RACForm, type FormProps } from 'react-aria-components/Form';
import {
  type LabelProps,
  Label as RACLabel,
} from 'react-aria-components/Label';
import {
  type FieldErrorProps,
  FieldError as RACFieldError,
} from 'react-aria-components/FieldError';
import { type ButtonProps, Button } from 'react-aria-components/Button';
import { type TextProps } from 'react-aria-components/Text';
import './Form.css';
import { Text } from '../Content/Content';

/** Renders a form element with React Aria form semantics. */
export const Form = (props: Readonly<FormProps>) => {
  return <RACForm {...props} />;
};

export const Label = (props: Readonly<LabelProps>) => {
  return <RACLabel {...props} />;
};

export const FieldError = (props: Readonly<FieldErrorProps>) => {
  return <RACFieldError {...props} />;
};

export const Description = (props: Readonly<TextProps>) => {
  return <Text slot='description' className='field-description' {...props} />;
};

export const FieldButton = (props: Readonly<ButtonProps>) => {
  return <Button {...props} className='field-Button' />;
};
