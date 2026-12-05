import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import QuoteStatusPill from './QuoteStatusPill';
import { QuoteStatus } from '../../routes/common/enums';

const meta = preview.meta({ component: QuoteStatusPill, tags: ['!autodocs'] });

export const CoversClosedExpiredAndUnknownStatuses = meta.story({
  render: () => (
    <div>
      <QuoteStatusPill status={QuoteStatus.QuoteExpired} />
      <QuoteStatusPill status={QuoteStatus.QuoteClosed} />
      <QuoteStatusPill status='Unrecognized status' />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Quotation expired')).toBeVisible();
    await expect(canvas.getByText('Quotation closed')).toBeVisible();
    await expect(canvas.getByText('Unrecognized status')).toBeVisible();
  },
});
