import type { FieldErrors, FieldValues, Resolver } from 'react-hook-form';
import type { ValidationError } from 'yup';
import { getIn, setIn } from './formPath';
import type { ValidationSchema } from './types';
import { getInnerErrors, validateYupSchema } from './utils';

type SaveAwareFieldValues = FieldValues & { saveAndExit?: boolean };

function yupErrorToFieldErrors<TFieldValues extends FieldValues>(
  error: ValidationError,
): FieldErrors<TFieldValues> {
  let fieldErrors = {};
  const innerErrors = getInnerErrors(error) ?? [];

  if (innerErrors.length > 0) {
    innerErrors.forEach((innerError) => {
      if (
        innerError.path &&
        getIn(fieldErrors, innerError.path) === undefined
      ) {
        fieldErrors = setIn(fieldErrors, innerError.path, {
          type: 'validation',
          message: innerError.message,
        });
      }
    });
  } else if (error.path) {
    fieldErrors = setIn(fieldErrors, error.path, {
      type: 'validation',
      message: error.message,
    });
  }

  return fieldErrors;
}

/**
 * Builds an RHF resolver that keeps the shell's save-aware Yup behavior:
 * soft validation for save-and-exit and hard validation for normal submit.
 */
export function createSaveAwareYupResolver<
  TFieldValues extends SaveAwareFieldValues,
>(
  softSchema: ValidationSchema | undefined,
  hardSchema: ValidationSchema | undefined,
): Resolver<TFieldValues> {
  return async (values) => {
    const schema = values.saveAndExit === true ? softSchema : hardSchema;

    const validationError = await validateYupSchema(schema, values);
    if (!validationError) {
      return { values, errors: {} };
    }

    return {
      values: {},
      errors: yupErrorToFieldErrors<TFieldValues>(validationError),
    };
  };
}
