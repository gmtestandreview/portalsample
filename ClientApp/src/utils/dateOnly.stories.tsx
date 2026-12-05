import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { useState } from 'react';
import {
  dateOnlyToApiDate,
  dateOnlyToPickerDate,
  dateOnlyToStoredDateTimeString,
  formatDateOnlyForDisplay,
  parseApiDateOnlyInput,
  parseDateOnlyInput,
  parseDateOnlyValue,
} from './dateOnly';
import type { DateOnlyValue } from './dateOnly';

const DateOnlyHarness = () => {
  const [result, setResult] = useState('Ready');

  const showSupportedDateCases = () => {
    const dateOnly = '2024-02-29' as DateOnlyValue;
    const dates = [
      parseDateOnlyValue(dateOnly),
      parseDateOnlyValue('2023-02-29'),
      parseDateOnlyInput(null),
      parseDateOnlyInput(new Date(Number.NaN)),
      parseDateOnlyInput(new Date(2024, 1, 29)),
      parseDateOnlyInput('2024-02-29T23:30:00-10:00'),
      parseDateOnlyInput('29/02/2024'),
      parseDateOnlyInput('not a date'),
      parseApiDateOnlyInput(new Date(Date.UTC(2024, 1, 29))),
      parseApiDateOnlyInput(new Date(Number.NaN)),
      parseApiDateOnlyInput('2024-02-29'),
    ];

    setResult(
      JSON.stringify({
        dates,
        pickerDate: dateOnlyToPickerDate(dateOnly).getDate(),
        apiDate: dateOnlyToApiDate(dateOnly).toISOString(),
        storedDate: dateOnlyToStoredDateTimeString(dateOnly),
        displayDate: formatDateOnlyForDisplay(dateOnly),
      }),
    );
  };

  return (
    <section>
      <button type='button' onClick={showSupportedDateCases}>
        Show date conversion examples
      </button>
      <output aria-label='Date conversion results'>{result}</output>
    </section>
  );
};

const meta = preview.meta({
  title: 'Utilities/Date only values',
  component: DateOnlyHarness,
});

export const SupportedInputFormats = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Show date conversion examples' }),
    );
    const result = canvas.getByLabelText('Date conversion results');
    await expect(result).toHaveTextContent('2024-02-29');
    await expect(result).toHaveTextContent('29 Feb 2024');
    await expect(result).toHaveTextContent('2024-02-29T00:00:00+00:00');
    await expect(result).toHaveTextContent('2024-02-29T00:00:00.000Z');
  },
});
