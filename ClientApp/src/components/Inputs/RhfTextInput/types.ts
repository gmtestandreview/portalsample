import type { ReactNode } from 'react';

/**
 * Props for the React Hook Form text box. The legacy `TextInput` extras
 * (`type`, the ARIA combobox attributes, pointer and key handlers) are added
 * with their first RHF consumer, not before.
 */
export interface RhfTextInputProps {
  /** Visible label for the text field and its summary value. */
  label: string;
  /** React Hook Form name used to read and update this field's value. */
  name: string;
  /** Contextual help content displayed with the field. */
  inlineHelp?: ReactNode;
  /** Heading displayed with the contextual help content. */
  inlineHelpTitle?: string | undefined;
  /** Prevents the user from editing the field. */
  disabled?: boolean | undefined;
  /** Renders the field as read-only while keeping its value available to the form. */
  readonly?: boolean | undefined;
  /** Overrides the generated input id. */
  id?: string | undefined;
  /** Browser autocomplete hint for the input. */
  autoComplete?: string | undefined;
  /** Placeholder text shown while the field is empty. */
  placeholder?: string | undefined;
  /** Additional class name applied to the field container. */
  containerClassName?: string | undefined;
  /** Additional class name applied to the text input. */
  className?: string | undefined;
  /** Hides the field-level validation message. */
  supressFieldLevelMessages?: boolean | undefined;
  /** Shows the field label and value as summary text instead of an input. */
  isSummary?: boolean | undefined;
  /** Side effect run after the field value has been updated. */
  onChange?: ((value: string) => void) | undefined;
  /** Side effect run when the field loses focus, before the value is trimmed. */
  onBlur?: (() => void) | undefined;
}
