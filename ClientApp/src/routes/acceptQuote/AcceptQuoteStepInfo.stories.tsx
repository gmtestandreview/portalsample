import type { Meta, StoryObj } from '@storybook/react-vite';
import AcceptQuoteStepInfo from './AcceptQuoteStepInfo';

const meta = {
  title: 'Routes/AcceptQuote/AcceptQuoteStepInfo',
  component: AcceptQuoteStepInfo,
} satisfies Meta<typeof AcceptQuoteStepInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

const infoContent = (
  <>
    <strong>Important information</strong>
    <p>Review these details before continuing.</p>
  </>
);

export const Default: Story = {
  args: {
    children: infoContent,
    isLoading: false,
    showInfo: true,
  },
};

export const Loading: Story = {
  args: {
    children: infoContent,
    isLoading: true,
    showInfo: true,
  },
};

export const HiddenForSummary: Story = {
  args: {
    children: infoContent,
    isLoading: false,
    showInfo: false,
  },
};
