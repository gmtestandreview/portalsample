import preview from '../../../../.storybook/preview';
import NoDeliveryInfoPanel from './NoDeliveryInfoPanel';

const meta = preview.meta({
  title: 'Routes/Common/NoDeliveryInfoPanel',
  component: NoDeliveryInfoPanel,
});

export const Basic = meta.story({
  args: { variant: 'basic' },
});

export const Information = meta.story({
  args: { variant: 'info' },
});
