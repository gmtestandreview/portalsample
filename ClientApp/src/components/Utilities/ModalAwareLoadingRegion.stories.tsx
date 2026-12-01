import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import ModalAwareLoadingRegion from './ModalAwareLoadingRegion';

const meta = preview.meta({
  title: 'Components/ModalAwareLoadingRegion',
  component: ModalAwareLoadingRegion,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    children: <p>Application details are ready.</p>,
    isDataLoading: false,
    isModalOpen: false,
  },
});

export const ContentReady = meta.story();

export const Loading = meta.story({
  args: {
    isDataLoading: true,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Loading data...')).toBeVisible();
  },
});

export const LoadingWhileModalIsOpen = meta.story({
  args: {
    isDataLoading: true,
    isModalOpen: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Application details are ready.'),
    ).toBeVisible();
    await expect(canvas.queryByText('Loading data...')).not.toBeInTheDocument();
  },
});
