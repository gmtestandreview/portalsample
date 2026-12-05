import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import * as yup from 'yup';
import { createSaveAwareYupResolver } from './saveAwareYupResolver';
import { flattenRhfErrors } from './ErrorSummary/rhfErrors';
import {
  getInnerErrors,
  isFieldPathHidden,
  isHidden,
  normalizeSubmitValues,
  removeHidden,
  validateForm,
  validateYupSchema,
} from './utils';

const assertVisibilityHelpers = async () => {
  const values = { secret: 'hidden', profile: { city: 'Canberra' } };
  const hidden = { secret: true, profile: { city: true, this: true } };

  await expect(isFieldPathHidden(undefined, values)).toBe(false);
  await expect(isFieldPathHidden(true, values)).toBe(true);
  await expect(isFieldPathHidden(false, values)).toBe(false);
  await expect(isFieldPathHidden(() => true, values)).toBe(true);
  await expect(isFieldPathHidden(() => false, values)).toBe(false);
  await expect(isFieldPathHidden('hidden', values)).toBe(false);
  await expect(isHidden('secret', hidden, values)).toBe(true);
  await expect(
    isHidden('profile.city', { profile: { city: true } }, values),
  ).toBe(true);
  await expect(isHidden('profile.city', hidden, values)).toBe(true);
  await expect(
    isHidden('profile.city', { profile: { this: () => true } }, values),
  ).toBe(true);
  await expect(isHidden('profile.city', {}, values)).toBe(false);
  await expect(
    isHidden('items[0].name', { items: { this: true } }, values),
  ).toBe(true);
  await expect(isHidden('items[0].name', {}, values)).toBe(false);
  await expect(isHidden('items[0]', { items: true }, values)).toBe(true);
  await expect(isHidden('items[0]', {}, values)).toBe(false);
  await expect(isHidden('missing]', {}, values)).toBe(false);
  const nestedArrayValues = { items: [{ name: ['visible'] }] };
  await expect(
    isHidden(
      'items[0].name[0]',
      { items: { 0: { name: true } } },
      nestedArrayValues,
    ),
  ).toBe(true);
};

const assertHiddenValueRemoval = async () => {
  const values = {
    visible: 'keep',
    secret: 'remove',
    profile: { city: 'keep', private: 'remove' },
    items: [{ visible: 'keep', secret: 'remove' }, 'plain'],
  };
  const hidden = {
    secret: true,
    profile: { private: true },
    items: false,
  };

  await expect(removeHidden(values, values, hidden)).toEqual({
    visible: 'keep',
    profile: { city: 'keep' },
    items: [{ visible: 'keep', secret: 'remove' }, 'plain'],
  });
  await expect(
    removeHidden(
      { secret: 'remove' },
      values,
      { profile: { secret: true } },
      'profile',
    ),
  ).toEqual({});
  await expect(removeHidden('not an object', values, {})).toEqual({});
  await expect(
    normalizeSubmitValues(
      {
        name: 'Example',
        empty: '',
        unloaded: {},
        loadedEmpty: {},
        secret: 'remove',
      },
      { secret: true },
      { loadedEmpty: {} },
    ),
  ).toEqual({ name: 'Example', loadedEmpty: {} });
  await expect(normalizeSubmitValues({ loadedEmpty: {} }, {})).toEqual({});
  const nullPrototypeLoadedValues: Record<string, unknown> = {};
  Object.setPrototypeOf(nullPrototypeLoadedValues, null);
  nullPrototypeLoadedValues['loadedEmpty'] = {};
  await expect(
    normalizeSubmitValues({ loadedEmpty: {} }, {}, nullPrototypeLoadedValues),
  ).toEqual({ loadedEmpty: {} });
};

const assertValidationHelpers = async () => {
  const schema = yup.object({
    name: yup.string().required('Name is required'),
  });
  await expect(getInnerErrors({})).toBeUndefined();
  await expect(getInnerErrors({ inner: [] })).toEqual([]);
  await expect(validateYupSchema(undefined, {})).resolves.toBeUndefined();
  await expect(
    validateYupSchema(schema, { name: 'Example' }),
  ).resolves.toBeUndefined();
  await expect(validateYupSchema(schema, {})).resolves.toBeInstanceOf(
    yup.ValidationError,
  );
  await expect(validateForm(undefined, {})({})).resolves.toEqual({});
  await expect(validateForm(schema, {})({ name: 'Example' })).resolves.toEqual(
    {},
  );
  await expect(validateForm(schema, {})({})).resolves.toEqual({
    name: 'Name is required',
  });
  await expect(validateForm(schema, { name: true })({})).resolves.toEqual({});

  const directErrorSchema = yup.object({ name: yup.string() });
  const directError = new yup.ValidationError(
    'Name is invalid',
    undefined,
    'name',
  );
  Object.defineProperty(directError, 'inner', { value: [] });
  directErrorSchema.validate = () => Promise.reject(directError);
  await expect(validateForm(directErrorSchema, {})({})).resolves.toEqual({
    name: 'Name is invalid',
  });

  const errorWithoutInner = new yup.ValidationError('Invalid form');
  Object.defineProperty(errorWithoutInner, 'inner', { value: undefined });
  directErrorSchema.validate = () => Promise.reject(errorWithoutInner);
  await expect(validateForm(directErrorSchema, {})({})).resolves.toEqual({});

  const pathlessError = new yup.ValidationError('Invalid form');
  Object.defineProperty(pathlessError, 'inner', { value: [] });
  directErrorSchema.validate = () => Promise.reject(pathlessError);
  await expect(validateForm(directErrorSchema, {})({})).resolves.toEqual({});

  const throwingSchema = yup.object({
    name: yup.string().test('unexpected', 'unexpected', () => {
      throw new Error('unexpected validation failure');
    }),
  });
  await expect(
    validateYupSchema(throwingSchema, { name: 'Example' }),
  ).rejects.toThrow('unexpected validation failure');
  await expect(
    validateForm(throwingSchema, {})({ name: 'Example' }),
  ).rejects.toThrow('unexpected validation failure');
};

const assertSaveAwareResolver = async () => {
  const softSchema = yup.object({ name: yup.string() });
  const hardSchema = yup.object({
    name: yup.string().required('Name is required').min(3, 'Name is too short'),
  });
  const resolver = createSaveAwareYupResolver<{
    name: string;
    saveAndExit?: boolean;
  }>(softSchema, hardSchema);
  const options = {
    criteriaMode: 'firstError' as const,
    fields: {},
    names: ['name'] as ('name' | 'saveAndExit')[],
    shouldUseNativeValidation: false,
  };

  const softResult = await resolver(
    { name: '', saveAndExit: true },
    undefined,
    options,
  );
  await expect(softResult).toEqual({
    values: { name: '', saveAndExit: true },
    errors: {},
  });

  const hardResult = await resolver(
    { name: '', saveAndExit: false },
    undefined,
    options,
  );
  await expect(hardResult.values).toEqual({});
  await expect(hardResult.errors.name?.message).toBe('Name is required');

  const directSchema = yup.object({ name: yup.string() });
  const directError = new yup.ValidationError(
    'Name is invalid',
    undefined,
    'name',
  );
  Object.defineProperty(directError, 'inner', { value: [] });
  directSchema.validate = () => Promise.reject(directError);
  const directResolver = createSaveAwareYupResolver<{
    name: string;
    saveAndExit?: boolean;
  }>(undefined, directSchema);
  const directResult = await directResolver(
    { name: '', saveAndExit: false },
    undefined,
    options,
  );
  await expect(directResult.errors.name?.message).toBe('Name is invalid');

  const pathlessError = new yup.ValidationError('Form is invalid');
  Object.defineProperty(pathlessError, 'inner', { value: undefined });
  directSchema.validate = () => Promise.reject(pathlessError);
  const pathlessResult = await directResolver(
    { name: '', saveAndExit: false },
    undefined,
    options,
  );
  await expect(pathlessResult.errors).toEqual({});
};

const assertFlattenedRhfErrors = async () => {
  const errors = {
    contacts: [
      {
        firstName: { type: 'required', message: 'First name is required.' },
        emptyMessage: { type: 'manual', message: '' },
        nonStringMessage: { type: 'manual', message: 3 },
      },
    ],
    missing: null,
    scalar: 'ignored',
  };
  await expect(flattenRhfErrors(null)).toEqual({});
  await expect(flattenRhfErrors(errors)).toEqual({
    'contacts.0.firstName': 'First name is required.',
  });
};

const meta = {
  component: () => <output>Form utility paths are checked in play.</output>,
  title: 'Forms/Form utility coverage',
  tags: ['!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversFormUtilities: Story = {
  play: async () => {
    await assertVisibilityHelpers();
    await assertHiddenValueRemoval();
    await assertValidationHelpers();
    await assertSaveAwareResolver();
    await assertFlattenedRhfErrors();
  },
};
