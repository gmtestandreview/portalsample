import { useCallback, useEffect, useMemo, useRef } from 'react';
import type { ReactNode } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import type { DefaultValues, FieldValues } from 'react-hook-form';
import { RhfHiddenRulesProvider } from '../RhfHidableField/RhfHiddenRulesProvider';
import { normalizeSubmitValues } from '../utils';
import type { FormValues, Hideable, ValidationSchema } from '../types';
import { createWizardYupResolver } from './wizardYupResolver';
import type { SubmitMode, WizardYupResolverContext } from './wizardYupResolver';
import AppLogger from '../../../instrumentation/AppLogger';
import { RhfFormApiContext } from './rhfFormApiContext';
import type { RhfFormApi } from './rhfFormApiContext';

const NO_HIDDEN_RULES: Hideable = {};

class SubmitModeContext implements WizardYupResolverContext {
  submitMode: SubmitMode = 'next';

  setSubmitMode(mode: SubmitMode): void {
    this.submitMode = mode;
  }
}

export interface RhfFormProps<T extends FormValues> {
  /** Values used to initialise the form; a new object identity resets it. */
  initialValues: T;
  /** Schema used for validation when saving a draft. */
  validateSoft?: ValidationSchema;
  /** Schema used for validation when progressing or submitting. */
  validateHard?: ValidationSchema;
  /** Rules identifying fields omitted from submitted values while hidden. */
  hidingFields?: Hideable;
  /** Receives normalized form values after a next or submit action. */
  onSubmit: (values: T) => undefined | Promise<unknown>;
  /** Receives normalized form values after save and exit. */
  onSaveAndExit?: (values: T) => undefined | Promise<unknown>;
  /** Form content, or a render function receiving the form API. */
  children?: ReactNode | ((api: RhfFormApi) => ReactNode);
}

/**
 * Core of the React Hook Form wizard shell: owns `useForm`, the provider, hide
 * rules and the submit mode. The mode lives in a ref outside the form values and
 * returns to `next` after every submit, so a failed save and exit no longer
 * leaves the soft schema active (decision D-3). The banner, spinner and unsaved
 * prompt are added around it by the wizard step.
 *
 * `initialValues` is compared by identity: a new object (a fresh load) resets
 * the form, clearing errors, touched state and the submit count, and a re-render
 * with the same object does not.
 */
const RhfForm = <T extends FormValues>(props: Readonly<RhfFormProps<T>>) => {
  const {
    initialValues,
    validateSoft,
    validateHard,
    hidingFields,
    onSubmit,
    onSaveAndExit,
    children,
  } = props;
  const hidden = hidingFields ?? NO_HIDDEN_RULES;

  const validationContext = useMemo<SubmitModeContext>(
    () => new SubmitModeContext(),
    [],
  );

  const resolver = useMemo(
    () =>
      createWizardYupResolver<T>({
        softSchema: validateSoft,
        hardSchema: validateHard,
        getHidden: () => hidden,
      }),
    [hidden, validateSoft, validateHard],
  );

  const methods = useForm<T, WizardYupResolverContext>({
    defaultValues: initialValues as DefaultValues<T>,
    resolver,
    context: validationContext,
    // The shell validates on every change and blur, before and after a submit; 'all'
    // does the same ('onTouched' skips blur once the form has been submitted).
    // Errors only show once a field is touched or the form is submitted.
    mode: 'all',
    // The error summary takes focus after an invalid submit (decision D-2);
    // RHF must not also move focus to the first invalid field.
    shouldFocusError: false,
  });
  const { reset, handleSubmit } = methods;

  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  const submitBlockedRef = useRef(false);

  const submit = useCallback(
    async (mode: SubmitMode) => {
      if (submitBlockedRef.current) return;

      validationContext.setSubmitMode(mode);
      try {
        await handleSubmit(async (values) => {
          const payload = normalizeSubmitValues(values, hidden, initialValues);
          if (mode === 'saveAndExit' && onSaveAndExit) {
            await onSaveAndExit(payload);
          } else {
            await onSubmit(payload);
          }
        })();
      } catch (error) {
        AppLogger.error('Form submission failed.', error as Error);
      } finally {
        validationContext.setSubmitMode('next');
      }
    },
    [
      handleSubmit,
      hidden,
      initialValues,
      onSaveAndExit,
      onSubmit,
      validationContext,
    ],
  );

  const api = useMemo<RhfFormApi>(
    () => ({
      submit,
      onFormSubmit: (event) => {
        event?.preventDefault();
        void submit('next');
      },
      setSubmitBlocked: (blocked) => {
        submitBlockedRef.current = blocked;
      },
    }),
    [submit],
  );

  return (
    <FormProvider
      {...(methods as unknown as ReturnType<typeof useForm<FieldValues>>)}
    >
      <RhfHiddenRulesProvider rules={hidden}>
        <RhfFormApiContext value={api}>
          {typeof children === 'function' ? children(api) : children}
        </RhfFormApiContext>
      </RhfHiddenRulesProvider>
    </FormProvider>
  );
};

export default RhfForm;
export type { SubmitMode };
