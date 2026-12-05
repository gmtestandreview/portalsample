import { useState } from 'react';
import { useMsal } from '@azure/msal-react';
import { expect, waitFor, within } from 'storybook/test';
import { http, HttpResponse } from 'msw/http';
import preview from '../../../../.storybook/preview';
import { Title } from '../../api/web-api-client';
import type { ContactFormStep } from '../../api/web-api-client';
import { withPortalProviders } from '../../storybook/storybookHarness';
import { mergeCompleteAccountContext } from '../../authentication/accountContextHelpers';
import {
  useAccountDispatch,
  useAccountState,
} from '../../authentication/hooks';
import { ErrorType } from '../../components/forms/WizardForm/types';
import { discardToSignOut } from '../common/accountContactWizardProps';
import {
  clearDashboardNotification,
  getDashboardNotification,
} from '../../storage/notification';
import { createContactWizardStepProps } from './contactWizardStepProps';

interface ContactTitleHidingFields {
  contact?: {
    titleOther?: (values: Partial<ContactFormStep>) => boolean;
  };
}

const getContactStepProps = createContactWizardStepProps({
  bannerTitle: 'Contact details',
  discard: discardToSignOut,
});

const runContactAction = async (
  action: () => Promise<unknown>,
  setStatus: (status: string) => void,
  messages: { success: string; failure: string },
) => {
  try {
    await action();
    setStatus(messages.success);
  } catch {
    setStatus(messages.failure);
  }
};

const useContactStepActions = () => {
  const { accounts, instance } = useMsal();
  const accountContext = mergeCompleteAccountContext(
    useAccountState(),
    useAccountDispatch(),
  );
  const [status, setStatus] = useState('Ready');
  const props = getContactStepProps(accounts, instance, [], accountContext, 0);

  const loadDetails = () =>
    runContactAction(() => Promise.resolve(props.loadStepValues()), setStatus, {
      success: 'Contact details loaded',
      failure: 'Contact load failed',
    });
  const saveDetails = () =>
    runContactAction(
      () => Promise.resolve(props.onSaveAndNext?.({}, false)),
      setStatus,
      { success: 'Contact details saved', failure: 'Contact save failed' },
    );
  const checkLoadRedirect = () => {
    setStatus(
      `Load redirect: ${props.getRedirectionLocationOnError?.(412, ErrorType.Load) ?? 'none'}`,
    );
  };
  const checkSaveRedirect = () => {
    setStatus(
      `Save redirect: ${props.getRedirectionLocationOnError?.(412, ErrorType.Update) ?? 'none'}`,
    );
  };
  const checkTitleVisibility = () => {
    const titleOtherRule = (props.hidingFields as ContactTitleHidingFields)
      .contact?.titleOther;
    if (!titleOtherRule) return;
    const hideOtherTitle = titleOtherRule({ contact: { title: Title.Mr } });
    const hideCustomTitle = titleOtherRule({
      contact: { title: Title.Other },
    });
    setStatus(
      `Other title hidden: ${String(hideOtherTitle)}; custom title hidden: ${String(hideCustomTitle)}`,
    );
  };

  return {
    checkLoadRedirect,
    checkSaveRedirect,
    checkTitleVisibility,
    loadDetails,
    saveDetails,
    status,
  };
};

const ContactStepPropsProbe = () => {
  const {
    checkLoadRedirect,
    checkSaveRedirect,
    checkTitleVisibility,
    loadDetails,
    saveDetails,
    status,
  } = useContactStepActions();

  return (
    <section>
      <output aria-label='Contact workflow status'>{status}</output>
      <button type='button' onClick={() => void loadDetails()}>
        Load contact details
      </button>
      <button type='button' onClick={() => void saveDetails()}>
        Save contact details
      </button>
      <button type='button' onClick={checkLoadRedirect}>
        Check load error redirect
      </button>
      <button type='button' onClick={checkSaveRedirect}>
        Check save error redirect
      </button>
      <button type='button' onClick={checkTitleVisibility}>
        Check title field visibility
      </button>
    </section>
  );
};

const meta = preview.meta({
  title: 'Routes/Contact/ContactWizardStepProps',
  component: ContactStepPropsProbe,
  decorators: [withPortalProviders],
  parameters: {
    portal: { authenticated: true },
  },
});

export const LoadsAndSavesContactDetails = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/contact/usercontact', () => HttpResponse.json({})),
      http.put(
        '/api/contact/save-contact',
        () => new HttpResponse(null, { status: 200 }),
      ),
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Load contact details' }),
    );
    await waitFor(() =>
      expect(
        canvas.getByLabelText('Contact workflow status'),
      ).toHaveTextContent('Contact details loaded'),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save contact details' }),
    );
    await waitFor(() =>
      expect(
        canvas.getByLabelText('Contact workflow status'),
      ).toHaveTextContent('Contact details saved'),
    );
  },
});

export const MissingAccountCannotLoadOrSave = meta.story({
  parameters: {
    portal: { authenticated: false },
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Load contact details' }),
    );
    await expect(
      await canvas.findByLabelText('Contact workflow status'),
    ).toHaveTextContent('Contact load failed');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save contact details' }),
    );
    await waitFor(() =>
      expect(
        canvas.getByLabelText('Contact workflow status'),
      ).toHaveTextContent('Contact save failed'),
    );
  },
});

export const SaveErrorsShowContactNotifications = meta.story({
  beforeEach({ msw }) {
    let saveCount = 0;
    clearDashboardNotification();
    msw.use(
      http.put('/api/contact/save-contact', () => {
        saveCount += 1;
        const status = saveCount === 1 ? 412 : 500;
        return HttpResponse.json({ status }, { status });
      }),
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const save = canvas.getByRole('button', { name: 'Save contact details' });

    await userEvent.click(save);
    await waitFor(() =>
      expect(getDashboardNotification()?.message).toBe(
        'This contact already exists. Please review the details and try again.',
      ),
    );
    await userEvent.click(save);
    await waitFor(() =>
      expect(getDashboardNotification()?.message).toBe(
        'There was an error saving your contact details.',
      ),
    );
  },
});

export const LoadAndSaveErrorRedirectsDiffer = meta.story({
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Check load error redirect' }),
    );
    await expect(
      canvas.getByLabelText('Contact workflow status'),
    ).toHaveTextContent('Load redirect:');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Check save error redirect' }),
    );
    await expect(
      canvas.getByLabelText('Contact workflow status'),
    ).toHaveTextContent('Save redirect: none');
  },
});

export const HidesCustomTitleUnlessOtherIsSelected = meta.story({
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Check title field visibility' }),
    );
    await expect(
      canvas.getByLabelText('Contact workflow status'),
    ).toHaveTextContent('Other title hidden: true; custom title hidden: false');
  },
});

export default meta;
