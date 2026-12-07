import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import axe from 'axe-core';
import { MemoryRouter } from 'react-router';
import {
  AccountDispatchCtx,
  AccountStateCtx,
} from '../../ClientApp/src/authentication/accountContext';
import InstrumentItem from '../../ClientApp/src/components/RequestList/instrumentItem';
import {
  ModalDispatchCtx,
  ModalStateCtx,
} from '../../ClientApp/src/components/modals/ModalContext';
import { instrumentRequest } from './helpers/requestListFixtures';

const noop = vi.fn<() => void>();

describe('instrumentItem accessibility', () => {
  it('does not emit aria-prohibited-attr for the card container', async () => {
    expect.hasAssertions();

    render(
      <MemoryRouter initialEntries={['/']}>
        <AccountStateCtx.Provider
          value={{
            isLoading: false,
            details: {
              organisation: 'Storybook Organisation',
              trading: 'Precision Testing',
              branch: 'Sydney Laboratory',
              homeAccountId: 'mock-home-account-id',
              userAcceptedTermsOfUse: true,
              accountCreationCompleted: true,
              accountContactCompleted: true,
              currentTermsVersion: '1',
              organisationIsCompleted: true,
              isDefaultOrganisation: true,
              showBranchSelector: false,
            },
          }}
        >
          <AccountDispatchCtx.Provider
            value={{
              setAgree: noop,
              setCompleted: noop,
              setContactCompleted: noop,
              setDefaultOrganisationId: noop,
              setTargetOrganisation: noop,
              setOrganisationAndBranch: noop,
              setUserProfile: () => Promise.resolve(true),
              setShowBranchSelector: noop,
              setShowRFQSelectModal: noop,
            }}
          >
            <ModalStateCtx.Provider
              value={{ showBranchSelector: false, showRFQDeleteModal: false }}
            >
              <ModalDispatchCtx.Provider
                value={{
                  setShowBranchSelector: noop,
                  setShowRFQDeleteModal: noop,
                  setShowRFQSelectModal: noop,
                }}
              >
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  <InstrumentItem request={instrumentRequest} />
                </ul>
              </ModalDispatchCtx.Provider>
            </ModalStateCtx.Provider>
          </AccountDispatchCtx.Provider>
        </AccountStateCtx.Provider>
      </MemoryRouter>,
    );

    const results = await axe.run(document.body);
    const target = results.incomplete.find(
      (item) => item.id === 'aria-prohibited-attr',
    );

    expect(target).toBeUndefined();
  });
});
