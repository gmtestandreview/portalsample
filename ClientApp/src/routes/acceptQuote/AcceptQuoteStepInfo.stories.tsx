import preview from '../../../../.storybook/preview';
import AcceptQuoteStepInfo from './AcceptQuoteStepInfo';

const meta = preview.meta({
  title: 'Routes/AcceptQuote/AcceptQuoteStepInfo',
  component: AcceptQuoteStepInfo,
});

const infoContent = (
  <>
    <strong>Important information</strong>
    <p>Review these details before continuing.</p>
  </>
);

export const Default = meta.story({
  args: {
    children: infoContent,
    isLoading: false,
    showInfo: true,
  },
});

export const Loading = meta.story({
  args: {
    children: infoContent,
    isLoading: true,
    showInfo: true,
  },
});

export const HiddenForSummary = meta.story({
  args: {
    children: infoContent,
    isLoading: false,
    showInfo: false,
  },
});
