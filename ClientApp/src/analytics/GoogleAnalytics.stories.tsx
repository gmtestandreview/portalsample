import preview from '../../../.storybook/preview';
import ReactGA from 'react-ga4';
import { expect, spyOn } from 'storybook/test';
import { trackGAEvent, trackGAPageView, trackGAPii } from './GoogleAnalytics';

const meta = preview.meta({
  title: 'Analytics/Google Analytics',
  component: () => <button type='button'>Track analytics event</button>,
});

export const TracksDefaultEvent = meta.story({
  play: async ({ canvas, userEvent }) => {
    const event = spyOn(ReactGA, 'event');
    await userEvent.click(canvas.getByRole('button'));
    trackGAEvent('dashboard-action');
    await expect(event).toHaveBeenCalledWith({
      action: 'Click',
      category: 'dashboard',
      label: 'dashboard-action',
    });
  },
});

export const TracksCategorizedEvent = meta.story({
  play: async ({ canvas, userEvent }) => {
    const event = spyOn(ReactGA, 'event');
    await userEvent.click(canvas.getByRole('button'));
    trackGAEvent('form-submit', 'forms');
    await expect(event).toHaveBeenCalledWith({
      action: 'Click',
      category: 'forms',
      label: 'form-submit',
    });
  },
});

export const IgnoresPagesWithoutPii = meta.story({
  play: async ({ canvas, userEvent }) => {
    const send = spyOn(ReactGA, 'send');
    await userEvent.click(canvas.getByRole('button'));
    trackGAPii();
    await expect(send).not.toHaveBeenCalled();
  },
});

export const RedactsPiiFields = meta.story({
  render: () => (
    <>
      <button type='button'>Track sanitized page</button>
      <input data-pii='email' value='person@example.test' readOnly />
      <input data-pii='reference' value='ABC123' readOnly />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    const send = spyOn(ReactGA, 'send');
    await userEvent.click(canvas.getByRole('button'));
    trackGAPii();
    await expect(send).toHaveBeenCalledWith({
      hitType: 'event',
      category: 'form_viewed_sanitized',
      data: { email: '[REDACTED]', reference: '[REDACTED]' },
    });
  },
});

export const TracksPageView = meta.story({
  play: async ({ canvas, userEvent }) => {
    const send = spyOn(ReactGA, 'send');
    await userEvent.click(canvas.getByRole('button'));
    trackGAPageView();
    await expect(send).toHaveBeenCalledWith({
      hitType: 'pageview',
      page: globalThis.location.pathname,
    });
  },
});
