import { CalendarDate } from '@internationalized/date';
import preview from '../../../../../.storybook/preview';
import { expect, fn, screen } from 'storybook/test';
import DatePickerField from './DatePickerField';

/**
 * Form-library neutral date field built on React Aria. The owner supplies the
 * `CalendarDate` value and the error message; `RhfDatePicker` binds it to React
 * Hook Form.
 */
const meta = preview.meta({
  component: DatePickerField,
  parameters: { layout: 'padded' },
  args: {
    id: 'event-date',
    label: 'Event date',
    name: 'eventDate',
    onBlur: fn(),
    onChange: fn(),
    value: null,
  },
});

export const Empty = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('group', { name: 'Event date' }),
    ).toBeVisible();
    await expect(canvas.getAllByRole('spinbutton')).toHaveLength(3);
  },
});

export const WithValue = meta.story({
  args: { value: new CalendarDate(2026, 6, 1) },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('spinbutton', { name: /day/ }),
    ).toHaveTextContent('01');
  },
});

export const WithInlineHelp = meta.story({
  args: { inlineHelp: 'Use the date shown on your certificate.' },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Use the date shown on your certificate.'),
    ).toBeVisible();
  },
});

export const Invalid = meta.story({
  args: { errorMessage: 'Enter a date that has not passed.' },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Enter a date that has not passed.'),
    ).toBeVisible();
  },
});

export const Disabled = meta.story({
  args: { isDisabled: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: /calendar/i }),
    ).toBeDisabled();
  },
});

export const ReadOnly = meta.story({
  args: { isReadOnly: true, value: new CalendarDate(2026, 6, 1) },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: /calendar/i }),
    ).toBeDisabled();
  },
});

export const PickingADateCallsOnChange = meta.story({
  args: { value: new CalendarDate(2026, 6, 1) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));
    await userEvent.click(
      await screen.findByRole('button', { name: /15 June 2026/ }),
    );

    await expect(args.onChange).toHaveBeenCalledWith(
      new CalendarDate(2026, 6, 15),
    );
  },
});

export const LeavingTheFieldCallsOnBlur = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('spinbutton', { name: /day/ }));
    await userEvent.tab({ shift: true });

    await expect(args.onBlur).toHaveBeenCalled();
  },
});

/** The Storybook preview freezes the clock at 1 April 2024. */
export const TodayButtonPicksToday = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));
    await userEvent.click(
      await screen.findByRole('button', { name: "Select today's date" }),
    );

    await expect(args.onChange).toHaveBeenCalledWith(
      new CalendarDate(2024, 4, 1),
    );
    await expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  },
});

export const TodayButtonDisabledOutsideLimits = meta.story({
  args: { maxValue: new CalendarDate(2024, 3, 31) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));

    await expect(
      await screen.findByRole('button', { name: "Select today's date" }),
    ).toBeDisabled();
  },
});

export const CloseButtonClosesTheCalendar = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));
    await userEvent.click(
      await screen.findByRole('button', { name: 'Close calendar' }),
    );

    await expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await expect(args.onChange).not.toHaveBeenCalled();
  },
});

export const IncompleteEntryCallsOnIncomplete = meta.story({
  args: { onIncomplete: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('spinbutton', { name: /day/ }));
    await userEvent.keyboard('14');
    await userEvent.click(document.body);

    await expect(args.onIncomplete).toHaveBeenCalledWith(
      expect.stringMatching(/^14\/\w+\/\w+$/),
    );
  },
});

export const EnterKeyCallsOnIncomplete = meta.story({
  args: { onIncomplete: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('spinbutton', { name: /day/ }));
    await userEvent.keyboard('14{Enter}');

    await expect(args.onIncomplete).toHaveBeenCalledWith(
      expect.stringMatching(/^14\/\w+\/\w+$/),
    );
  },
});

export const EnterOutsideDateSegmentsDoesNotReportIncomplete = meta.story({
  args: { onIncomplete: fn() },
  play: async ({ args, canvasElement, userEvent }) => {
    const field = canvasElement.querySelector('#event-date');
    if (!field) throw new Error('Date field container was not rendered.');

    await userEvent.click(field);
    await userEvent.keyboard('{Enter}');

    await expect(args.onIncomplete).not.toHaveBeenCalled();
  },
});

export const ClearingASegmentOfAFilledDateCallsOnIncomplete = meta.story({
  args: { onIncomplete: fn(), value: new CalendarDate(2026, 6, 1) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('spinbutton', { name: /month/ }));
    await userEvent.keyboard('{Backspace}');
    await userEvent.click(document.body);

    await expect(args.onIncomplete).toHaveBeenCalledWith(
      expect.stringMatching(/^01\/\w+\/2026$/),
    );
  },
});
