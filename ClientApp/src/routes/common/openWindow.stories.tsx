import preview from '../../../../.storybook/preview';
import { expect, spyOn } from 'storybook/test';
import {
  NO_OPENER_FEATURES,
  NEW_TAB_TARGET,
  openInternalRouteInNewTab,
  openPdfPageInSecureNewTab,
  openUrlInSecureNewTab,
} from './openWindow';

const meta = preview.meta({
  title: 'Routes/Common/Secure new tab helpers',
  component: () => <button type='button'>Run secure navigation</button>,
});

export const InternalRoute = meta.story({
  play: async ({ canvas, userEvent }) => {
    const open = spyOn(window, 'open').mockReturnValue(window);
    await userEvent.click(canvas.getByRole('button'));
    openInternalRouteInNewTab('/dashboard');
    await expect(open).toHaveBeenCalledWith(
      '/dashboard',
      NEW_TAB_TARGET,
      NO_OPENER_FEATURES,
    );
  },
});

export const RejectsExternalRoute = meta.story({
  play: async ({ canvas, userEvent }) => {
    const open = spyOn(window, 'open');
    await userEvent.click(canvas.getByRole('button'));
    openInternalRouteInNewTab('//external.example');
    await expect(open).not.toHaveBeenCalled();
  },
});

export const PdfPage = meta.story({
  play: async ({ canvas, userEvent }) => {
    const open = spyOn(window, 'open').mockReturnValue(window);
    await userEvent.click(canvas.getByRole('button'));
    openPdfPageInSecureNewTab('/certificate.pdf', '4 & 5');
    await expect(open).toHaveBeenCalledWith(
      '/certificate.pdf#page=4%20%26%205',
      NEW_TAB_TARGET,
      NO_OPENER_FEATURES,
    );
    await expect(window.opener).toBeNull();
  },
});

export const GenericUrl = meta.story({
  play: async ({ canvas, userEvent }) => {
    const open = spyOn(window, 'open').mockReturnValue(window);
    await userEvent.click(canvas.getByRole('button'));
    openUrlInSecureNewTab('https://measurement.gov.au');
    await expect(open).toHaveBeenCalledWith(
      'https://measurement.gov.au',
      NEW_TAB_TARGET,
      NO_OPENER_FEATURES,
    );
  },
});
