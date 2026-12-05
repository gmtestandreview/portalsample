import { useWatch } from 'react-hook-form';
import preview from '../../../../../.storybook/preview';
import { expect, screen } from 'storybook/test';
import RhfDatePicker from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const StoredValue = () => {
  const value = useWatch({ name: 'testDate' }) as unknown;
  return <output data-testid='stored'>{JSON.stringify(value)}</output>;
};

const prefilledJune = {
  portal: {
    rhf: { defaultValues: { testDate: '2026-06-01T00:00:00+00:00' } },
  },
};

/**
 * React Hook Form counterpart of `DatePicker`, built on React Aria. It must
 * render inside a `FormProvider`; the portal harness supplies one through
 * `portal.rhf`. The stories show the stored value next to the field. A
 * segmented day, month and year input only holds real dates, so the stored
 * value is a `yyyy-MM-ddT00:00:00+00:00` string, or `null` while the field is
 * empty or incomplete.
 */
const meta = preview.meta({
  title: 'Components/Inputs/RhfDatePicker',
  component: RhfDatePicker,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      rhf: { defaultValues: { testDate: '' } },
    },
  },
  args: {
    name: 'testDate',
    label: 'Date of test',
  },
  render: (args) => (
    <>
      <RhfDatePicker {...args} />
      <StoredValue />
    </>
  ),
});

export const TypedDateIsStored = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('spinbutton', { name: /day/ }));
    await userEvent.keyboard('14082026');

    await expect(canvas.getByTestId('stored')).toHaveTextContent(
      '"2026-08-14T00:00:00+00:00"',
    );
  },
});

export const IncompleteEntryIsStoredAsText = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('spinbutton', { name: /day/ }));
    await userEvent.keyboard('14');
    await userEvent.click(document.body);

    await expect(canvas.getByTestId('stored')).toHaveTextContent(
      /"14\/\w+\/\w+"/,
    );
  },
});

export const CalendarPickIsStored = meta.story({
  parameters: prefilledJune,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));
    await userEvent.click(
      await screen.findByRole('button', { name: /15 June 2026/ }),
    );

    await expect(canvas.getByTestId('stored')).toHaveTextContent(
      '"2026-06-15T00:00:00+00:00"',
    );
  },
});

export const Prefilled = meta.story({
  parameters: prefilledJune,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('spinbutton', { name: /day/ }),
    ).toHaveTextContent('01');
    await expect(
      canvas.getByRole('spinbutton', { name: /month/ }),
    ).toHaveTextContent('06');
    await expect(
      canvas.getByRole('spinbutton', { name: /year/ }),
    ).toHaveTextContent('2026');
  },
});

export const MinDateDisablesEarlierDays = meta.story({
  args: { minDate: new Date(2026, 5, 10) },
  parameters: {
    portal: {
      rhf: { defaultValues: { testDate: '2026-06-15T00:00:00+00:00' } },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /calendar/i }));

    await expect(
      await screen.findByRole('button', { name: /(?<!\d)9 June 2026/ }),
    ).toHaveAttribute('aria-disabled', 'true');
    await expect(
      screen.getByRole('button', { name: /(?<!\d)10 June 2026/ }),
    ).not.toHaveAttribute('aria-disabled', 'true');
  },
});

export const ErrorSummaryLinkFocusesTheField = meta.story({
  play: async ({ canvas, canvasElement }) => {
    canvasElement.querySelector<HTMLElement>('#testDate')?.focus();

    await expect(canvas.getByRole('spinbutton', { name: /day/ })).toHaveFocus();
  },
});

export const Summary = meta.story({
  args: { isSummary: true },
  parameters: prefilledJune,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('01 Jun 2026')).toBeVisible();
    await expect(canvas.queryByRole('spinbutton')).not.toBeInTheDocument();
  },
});
