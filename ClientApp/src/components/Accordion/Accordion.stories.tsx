import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { CustomAccordion, CustomAccordionBody } from './index';

const meta = preview.meta({
  component: CustomAccordion,
});

export const SingleSection = meta.story({
  render: (args) => (
    <CustomAccordion {...args}>
      <CustomAccordionBody
        id='quote-step'
        eventKey='0'
        name='Quote request details'
      >
        This section is visible when the accordion renders.
      </CustomAccordionBody>
    </CustomAccordion>
  ),
  args: {
    id: 'wizard-accordion-single',
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', {
      name: 'Quote request details',
    });
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  },
});

export const WithSubHeading = meta.story({
  render: (args) => (
    <CustomAccordion {...args}>
      <CustomAccordionBody
        id='contact-step'
        eventKey='0'
        name='Contact details'
        namePartTwo='Complete all required fields'
        namePartTwoClassName='text-body'
      >
        Contact details content.
      </CustomAccordionBody>
    </CustomAccordion>
  ),
  args: {
    id: 'wizard-accordion-subheading',
  },
});

export const WithRightSideContent = meta.story({
  render: (args) => (
    <CustomAccordion {...args}>
      <CustomAccordionBody
        id='application-status'
        eventKey='0'
        name='Application status'
        nameRHS={<span>Under review</span>}
        nameRHSClassName='text-nowrap'
      >
        The application is being reviewed.
      </CustomAccordionBody>
    </CustomAccordion>
  ),
  args: {
    id: 'wizard-accordion-right-side-content',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Under review')).toBeVisible();
  },
});

export const WithTertiaryHeading = meta.story({
  render: (args) => (
    <CustomAccordion {...args}>
      <CustomAccordionBody
        id='organisation-step'
        eventKey='0'
        name='Organisation details'
        namePartThree='ABN: 12345678901'
        namePartThreeClassName='text-secondary'
      >
        Organisation content.
      </CustomAccordionBody>
    </CustomAccordion>
  ),
  args: {
    id: 'wizard-accordion-tertiary-heading',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('ABN: 12345678901')).toBeVisible();
  },
});
