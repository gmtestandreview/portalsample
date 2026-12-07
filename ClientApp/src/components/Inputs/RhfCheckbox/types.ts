import type { ReactNode } from 'react';
import type { RhfRules } from '../useRhfFieldA11y';

/**
 * Props for the single boolean checkbox. The legacy `Checkbox` extras (`value`
 * for array membership, `validationClassName`) are added with their first RHF
 * consumer, not before.
 */
export interface RhfCheckboxProps {
  /** Visible label for the checkbox and its summary value. */
  label: string;
  /** React Hook Form name used to read and update this field's boolean value. */
  name: string;
  /** Overrides the generated checkbox id. */
  id?: string | undefined;
  /** Additional descriptive content displayed with the checkbox label. */
  descriptor?: ReactNode;
  /** Prevents the user from changing the checkbox. */
  disabled?: boolean | undefined;
  /** Announces required state; pair with RHF rules to enforce it. */
  isRequired?: boolean | undefined;
  /** React Hook Form validation rules for this checkbox. */
  rules?: RhfRules;
  /** Contextual help content displayed with the checkbox. */
  inlineHelp?: ReactNode;
  /** Hides the field-level validation message. */
  supressFieldLevelMessages?: boolean | undefined;
  /** Additional class name applied to the field container. */
  containerClassName?: string | undefined;
  /** Additional class name applied to the checkbox wrapper. */
  className?: string | undefined;
  /** Optional form content displayed beneath the checkbox. */
  subFormField?: ReactNode;
  /** Shows Yes or No summary text instead of the checkbox. */
  isSummary?: boolean | undefined;
  /** Side effect run after the field value has been updated. */
  onChange?: ((checked: boolean) => void) | undefined;
}
