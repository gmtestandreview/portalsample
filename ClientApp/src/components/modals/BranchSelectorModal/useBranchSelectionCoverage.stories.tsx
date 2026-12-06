import preview from '../../../../../.storybook/preview';
import { useState } from 'react';
import { http, HttpResponse } from 'msw/http';
import { expect, screen, userEvent } from 'storybook/test';
import BranchSelectorModal from '.';
import { BranchSelectionModalMode } from './enums';
import {
  mockAccountDetails,
  modalsMetaOptions,
} from '../../../storybook/modalsStoryHelpers';

const responseGate: { started: Promise<void>; release: () => void } = {
  started: Promise.resolve(),
  release: () => undefined,
};

const createPendingLookupHandler = (status: number) => {
  let signalRequest: () => void = () => undefined;
  responseGate.started = new Promise<void>((resolve) => {
    signalRequest = resolve;
  });
  return http.get('/api/organisations/byabn', () => {
    signalRequest();
    return new Promise((resolve) => {
      responseGate.release = () => {
        resolve(HttpResponse.json([], { status }));
      };
    });
  });
};

const SelectorUnmountHarness = () => {
  const [isMounted, setIsMounted] = useState(true);
  return (
    <>
      <button
        type='button'
        onClick={() => {
          setIsMounted(false);
        }}
      >
        Unmount selector
      </button>
      {isMounted ? <BranchSelectorModal /> : null}
    </>
  );
};

const meta = preview.meta({
  component: BranchSelectorModal,
  tags: ['!autodocs'],
  decorators: modalsMetaOptions.decorators,
  parameters: {
    ...modalsMetaOptions.parameters,
    portal: {
      accountDetails: mockAccountDetails,
      initialEntries: ['/branches'],
      modalState: {
        showBranchSelector: true,
        showRFQDeleteModal: false,
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
      },
    },
  },
});

export const IgnoresResponseAfterUnmount = meta.story({
  beforeEach({ msw }) {
    msw.use(createPendingLookupHandler(200));
  },
  render: () => <SelectorUnmountHarness />,
  play: async ({ canvas }) => {
    await responseGate.started;
    await userEvent.click(
      canvas.getByRole('button', { name: 'Unmount selector' }),
    );
    responseGate.release();
    await expect(
      screen.queryByRole('dialog', {
        name: /manage your branch or location/iu,
      }),
    ).toBeNull();
  },
});

export const IgnoresLoadFailureAfterUnmount = meta.story({
  beforeEach({ msw }) {
    msw.use(createPendingLookupHandler(500));
  },
  render: () => <SelectorUnmountHarness />,
  play: async ({ canvas }) => {
    await responseGate.started;
    await userEvent.click(
      canvas.getByRole('button', { name: 'Unmount selector' }),
    );
    responseGate.release();
    await expect(
      screen.queryByRole('dialog', {
        name: /manage your branch or location/iu,
      }),
    ).toBeNull();
  },
});
