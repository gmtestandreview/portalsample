import { useController } from 'react-hook-form';
import type { UseControllerProps } from 'react-hook-form';
import type { ReactNode } from 'react';
import { omitUndefined } from '../../utils/omitUndefined';
import { getControlId } from './getControlId';

// Deliberately non-generic: `FieldValues` is `Record<string, any>`, so `validate`
// callbacks receive `any`. Tightening that to `unknown` breaks typed consumer
// callbacks under strictFunctionTypes, and making the hook generic touches
// every input.
export type RhfRules = UseControllerProps['rules'];

interface UseRhfFieldA11yOptions {
  name: string;
  id?: string | undefined;
  inlineHelp?: ReactNode;
  supressFieldLevelMessages?: boolean | undefined;
  disabled?: boolean | undefined;
  rules?: RhfRules;
}

/**
 * Shared wiring for React Hook Form inputs: controller state, element ids,
 * disabled state, the validation message (shown once touched or submitted and
 * never when field messages are suppressed), and `aria-describedby` for help and errors.
 */
export const useRhfFieldA11y = ({
  name,
  id,
  inlineHelp,
  supressFieldLevelMessages,
  disabled,
  rules,
}: UseRhfFieldA11yOptions) => {
  const { field, fieldState, formState } = useController({
    name,
    ...omitUndefined({ disabled, rules }),
  });
  const controlId = getControlId(id, name);
  const helpId = inlineHelp ? `help-${controlId}` : undefined;
  const validationMessageId = `${controlId}-validation-msg`;
  const errorMessage =
    !supressFieldLevelMessages &&
    (fieldState.isTouched || formState.isSubmitted)
      ? fieldState.error?.message
      : undefined;
  const describedBy =
    [helpId, errorMessage ? validationMessageId : undefined]
      .filter(Boolean)
      .join(' ') || undefined;

  return {
    fieldName: field.name,
    fieldValue: field.value as unknown,
    fieldRef: field.ref,
    onFieldChange: field.onChange,
    onFieldBlur: field.onBlur,
    controlId,
    helpId,
    validationMessageId,
    errorMessage,
    describedBy,
  };
};

export type RhfFieldA11yResult = ReturnType<typeof useRhfFieldA11y>;
