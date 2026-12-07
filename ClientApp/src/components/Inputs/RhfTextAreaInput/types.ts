import type { ReactNode } from 'react';

/**
 * Props for the React Hook Form multi-line text box. Everything the legacy
 * `TextAreaInput` accepts that its first consumers use is supported here.
 * `readonly`, `autoComplete`, and `onChange`/`onBlur` side-effect hooks are
 * not supported by the legacy component, so they are not added here either.
 */
export interface RhfTextAreaInputProps {
  /** Visible label for the text area and its summary value. */
  label: string;
  /** React Hook Form name used to read and update this field's value. */
  name: string;
  /** Contextual help content displayed with the field. */
  inlineHelp?: ReactNode;
  /** Prevents the user from editing the text area. */
  disabled?: boolean | undefined;
  /** Overrides the generated text area id. */
  id?: string | undefined;
  /** Number of visible text rows; defaults to three when omitted. */
  rows?: number | undefined;
  /** Placeholder text shown while the text area is empty. */
  placeholder?: string | undefined;
  /** Displays a live count of trimmed characters; it does not limit typing. */
  maxCharacters?: number | undefined;
  /** Additional class name applied to the field container. */
  containerClassName?: string | undefined;
  /** Additional class name applied to the text area. */
  className?: string | undefined;
  /** Hides the field-level validation message. */
  supressFieldLevelMessages?: boolean | undefined;
  /** Shows the field label and value as summary text instead of a text area. */
  isSummary?: boolean | undefined;
}
