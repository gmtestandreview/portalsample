import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { useState } from 'react';
import { omitKeys } from './omitKeys';
import { omitUndefined } from './omitUndefined';
import { orIfEmpty } from './orIfEmpty';

const UtilityHarness = ({ rejectArray = false }: { rejectArray?: boolean }) => {
  const [result, setResult] = useState('Ready');

  const showResult = () => {
    if (rejectArray) {
      try {
        omitUndefined([]);
      } catch {
        setResult('Arrays are not supported');
      }
      return;
    }

    setResult(
      JSON.stringify({
        withoutSecret: omitKeys({ id: 'A1', secret: 'private' }, 'secret'),
        emptyFallback: orIfEmpty('', 'Default'),
        nullFallback: orIfEmpty(null, 'Default'),
        undefinedFallback: orIfEmpty(undefined, 'Default'),
        presentValue: orIfEmpty('NMI', 'Default'),
        definedEntries: omitUndefined({ name: 'NMI', missing: undefined }),
      }),
    );
  };

  return (
    <section>
      <button type='button' onClick={showResult}>
        Run utility examples
      </button>
      <output aria-label='Utility results'>{result}</output>
    </section>
  );
};

const meta = preview.meta({
  title: 'Utilities/Object helpers',
  component: UtilityHarness,
});

export const RetainsDefinedValues = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    const result = canvas.getByLabelText('Utility results');
    await expect(result).toHaveTextContent('withoutSecret');
    await expect(result).toHaveTextContent('"presentValue":"NMI"');
    await expect(result).toHaveTextContent('"emptyFallback":"Default"');
  },
});

export const RejectsArraysForOmitUndefined = meta.story({
  args: { rejectArray: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByLabelText('Utility results')).toHaveTextContent(
      'Arrays are not supported',
    );
  },
});
