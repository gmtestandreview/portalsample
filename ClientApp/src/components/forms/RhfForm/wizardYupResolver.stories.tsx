import preview from '../../../../../.storybook/preview';
import * as Yup from 'yup';
import { expect, within } from 'storybook/test';
import { createWizardYupResolver } from './wizardYupResolver';
import type { SubmitMode, WizardYupResolverContext } from './wizardYupResolver';
import type { Hideable } from '../types';

const requiredName = Yup.object({
  name: Yup.string().required('Name is required'),
});
const emptySchema = Yup.object({});

const runResolver = (
  hardSchema: Pick<Yup.AnyObjectSchema, 'validate'> | undefined,
  options: {
    softSchema?: Pick<Yup.AnyObjectSchema, 'validate'>;
    submitMode?: SubmitMode;
    hidden?: Hideable;
    values?: object;
  } = {},
) => {
  const resolver = createWizardYupResolver({
    softSchema: options.softSchema,
    hardSchema,
    getHidden: () => options.hidden ?? {},
  });

  return resolver(
    options.values ?? { name: '' },
    {
      submitMode: options.submitMode ?? 'next',
    } satisfies WizardYupResolverContext,
    { fields: {}, shouldUseNativeValidation: false },
  );
};

const ResolverScenarios = () => <h1>Wizard validation resolver scenarios</h1>;

const meta = preview.meta({
  title: 'Forms/RhfForm/WizardYupResolver',
  tags: ['!autodocs'],
  component: ResolverScenarios,
});

export const ValidationScenarios = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole('heading', {
      name: 'Wizard validation resolver scenarios',
    });
    await expect(heading).toBeVisible();
    await expect(heading).toHaveTextContent(
      'Wizard validation resolver scenarios',
    );

    const noSchema = await runResolver(undefined);
    await expect(noSchema).toStrictEqual({ values: { name: '' }, errors: {} });

    const softResult = await runResolver(requiredName, {
      softSchema: emptySchema,
      submitMode: 'saveAndExit',
    });
    await expect(softResult.errors).toStrictEqual({});

    const hardResult = await runResolver(requiredName);
    await expect(hardResult.errors).toMatchObject({
      name: { message: 'Name is required' },
    });

    const hiddenResult = await runResolver(requiredName, {
      hidden: { name: true },
    });
    await expect(hiddenResult).toStrictEqual({
      values: { name: '' },
      errors: {},
    });

    const repeatedRules = Yup.object({
      name: Yup.string().min(3, 'Too short').matches(/^x/, 'Must start with x'),
    });
    const repeatedErrors = await runResolver(repeatedRules, {
      values: { name: 'a' },
    });
    await expect(repeatedErrors.errors).toMatchObject({
      name: { message: 'Too short' },
    });

    const pathError = {
      validate: () => {
        throw new Yup.ValidationError('Bad value', 'v', 'name');
      },
    };
    const pathResult = await runResolver(pathError);
    await expect(pathResult.errors).toMatchObject({
      name: { message: 'Bad value' },
    });

    const singlePathError = {
      validate: () => {
        throw Object.assign(new Error('Odd error'), {
          name: 'ValidationError',
          path: 'name',
        });
      },
    };
    const singlePathResult = await runResolver(singlePathError);
    await expect(singlePathResult.errors).toMatchObject({
      name: { message: 'Odd error' },
    });

    const pathlessError = {
      validate: () => {
        throw new Yup.ValidationError('No path');
      },
    };
    const pathlessResult = await runResolver(pathlessError);
    await expect(pathlessResult).toStrictEqual({
      values: { name: '' },
      errors: {},
    });

    const brokenSchema = {
      validate: () => {
        throw new TypeError('schema bug');
      },
    };
    await expect(runResolver(brokenSchema)).rejects.toThrow('schema bug');
  },
});
