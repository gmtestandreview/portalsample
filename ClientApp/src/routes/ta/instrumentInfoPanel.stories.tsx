import preview from '../../../../.storybook/preview';
import { within, expect } from 'storybook/test';
import { http, HttpResponse } from 'msw';
import { withPortalProviders } from '../../storybook/storybookHarness';
import InstrumentInfoPanel from './instrumentInfoPanel';

/**
 * `InstrumentInfoPanel` is the contextual references sidebar shown while completing a
 * type-approval application. When an instrument category is selected it surfaces
 * reference/upload guidance (and, for new customers, the credit-check form); with no
 * selection it collapses to a screen-reader-only empty notice. Real reference links are
 * fetched only for valid instrument GUIDs, so these stories exercise the static panel.
 */
const meta = preview.meta({
  title: 'Routes/TypeApproval/InstrumentInfoPanel',
  component: InstrumentInfoPanel,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      authenticated: true,
    },
  },
  args: {
    name: 'instrument',
    isNewCustomer: true,
  },
});

export const WithReferences = meta.story({
  args: {
    selectedInstrumentCategoryId: 'category-area-measurement',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText('References for this instrument type'),
    ).toBeVisible();
    await expect(
      canvas.getByText('Technical specification documents'),
    ).toBeVisible();
    // New customers also see the credit-check form link.
    await expect(
      canvas.getByRole('link', {
        name: /download credit check application form/i,
      }),
    ).toBeVisible();
  },
});

export const NoSelection = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText(/no references for this instrument type/i),
    ).toBeInTheDocument();
  },
});

export const LoadsResourceContentForValidSelection = meta.story({
  args: {
    selectedInstrumentCategoryId: '123e4567-e89b-12d3-a456-426614174000',
    selectedInstrumentTypeId: '223e4567-e89b-12d3-a456-426614174000',
    isNewCustomer: false,
  },
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('*/api/lookup/info-panel-content', () =>
        HttpResponse.json([
          {
            requirementsLink: 'https://measurement.gov.au/reference',
            requirements: 'Review the reference guide.',
          },
        ]),
      ),
    );
  },
  play: async ({ canvas }) => {
    const reference = await canvas.findByRole('link', {
      name: /review the reference guide/i,
    });
    await expect(reference).toHaveAttribute(
      'href',
      'https://measurement.gov.au/reference',
    );
    await expect(
      canvas.queryByRole('link', { name: /download credit check/i }),
    ).not.toBeInTheDocument();
  },
});

export const UsesDefaultReferenceWhenNoContentIsReturned = meta.story({
  args: {
    selectedInstrumentCategoryId: '123e4567-e89b-12d3-a456-426614174000',
    selectedInstrumentTypeId: '223e4567-e89b-12d3-a456-426614174000',
  },
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('*/api/lookup/info-panel-content', () => HttpResponse.json([])),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText(
        'Select an instrument category and type to see more details.',
      ),
    ).toBeVisible();
  },
});
