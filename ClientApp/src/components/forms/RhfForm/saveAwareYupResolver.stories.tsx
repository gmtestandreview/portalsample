import type { Meta, StoryObj } from '@storybook/react-vite';
import * as Yup from 'yup';
import { expect } from 'storybook/test';
import { createSaveAwareYupResolver } from '../saveAwareYupResolver';

interface Values {
  name: string;
  saveAndExit?: boolean;
}

const requiredName = Yup.object({
  name: Yup.string().required('Name is required'),
});
const emptySchema = Yup.object({});

const meta = {
  component: () => <output>Save aware validation scenarios</output>,
  title: 'Forms/RhfForm/SaveAwareYupResolver',
  tags: ['!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const runResolver = (
  softSchema: Yup.AnyObjectSchema | undefined,
  hardSchema: Yup.AnyObjectSchema | undefined,
  values: Values,
) =>
  createSaveAwareYupResolver<Values>(softSchema, hardSchema)(
    values,
    {},
    {
      fields: {},
      shouldUseNativeValidation: false,
    },
  );

export const HandlesSaveAndSubmitValidation: Story = {
  play: async () => {
    const noSchema = await runResolver(undefined, undefined, { name: '' });
    await expect(noSchema).toStrictEqual({ values: { name: '' }, errors: {} });

    const saved = await runResolver(emptySchema, requiredName, {
      name: '',
      saveAndExit: true,
    });
    await expect(saved).toStrictEqual({
      values: { name: '', saveAndExit: true },
      errors: {},
    });

    const submitted = await runResolver(undefined, requiredName, { name: '' });
    await expect(submitted.errors).toMatchObject({
      name: { message: 'Name is required' },
    });

    const repeatedRules = Yup.object({
      name: Yup.string().min(3, 'Too short').matches(/^x/, 'Must start with x'),
    });
    const repeated = await runResolver(undefined, repeatedRules, { name: 'a' });
    await expect(repeated.errors).toMatchObject({
      name: { message: 'Too short' },
    });

    const pathless = Yup.object({
      name: Yup.string().test('pathless', 'No path', () => {
        throw new Yup.ValidationError('No path');
      }),
    });
    const noPath = await runResolver(undefined, pathless, { name: 'value' });
    await expect(noPath).toStrictEqual({ values: {}, errors: {} });
  },
};
