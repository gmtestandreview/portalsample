import preview from '../../../../.storybook/preview';
import { expect, spyOn } from 'storybook/test';
import MailingLabel from './mailingLabel';

const meta = preview.meta({
  title: 'Components/Utilities/MailingLabel',
  component: MailingLabel,
  args: {
    quotationIdNum: 'Q12345',
    nmiTestOfficerName: 'Alex Example',
    nmiFacilityName: 'National Measurement Institute',
    nmiFacilityAddress: '1 Measurement Drive, Sydney NSW 2000',
  },
});

export const Default = meta.story({});

export const ClipboardCopy = meta.story({
  play: async ({ canvas, userEvent }) => {
    spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    await userEvent.click(canvas.getByRole('button', { name: /copy/i }));
    await expect(
      canvas.getByRole('button', { name: /copied/i }),
    ).toHaveAttribute('title', 'Copied to clipboard!');
  },
});

export const ClipboardFailure = meta.story({
  play: async ({ canvas, userEvent }) => {
    spyOn(navigator.clipboard, 'writeText').mockRejectedValue(
      new Error('Clipboard unavailable'),
    );
    await userEvent.click(canvas.getByRole('button', { name: /copy/i }));
    await expect(canvas.getByRole('button', { name: /copy/i })).toHaveAttribute(
      'title',
      'Copy to clipboard',
    );
  },
});

export const PrintLabel = meta.story({
  play: async ({ canvas, userEvent }) => {
    const print = spyOn(globalThis, 'print');
    await userEvent.click(canvas.getByRole('button', { name: /print/i }));
    await expect(print).toHaveBeenCalledOnce();
  },
});

export const ActionsHidden = meta.story({
  args: { showPrintOrCopy: false },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole('button', { name: /print/i }),
    ).not.toBeInTheDocument();
    await expect(
      canvas.queryByRole('button', { name: /copy/i }),
    ).not.toBeInTheDocument();
  },
});
