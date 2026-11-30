import type { Meta, StoryObj } from '@storybook/react-vite';
import NoDeliveryInfoPanel from './NoDeliveryInfoPanel';

const meta = {
  title: 'Routes/Common/NoDeliveryInfoPanel',
  component: NoDeliveryInfoPanel,
} satisfies Meta<typeof NoDeliveryInfoPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: { variant: 'basic' },
};

export const Information: Story = {
  args: { variant: 'info' },
};
