import preview from '../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import useAccountContext from './hooks';
import { AccountDispatchCtx, AccountStateCtx } from './accountContext';
import useUserServices from '../hooks/useUserServices';

const AccountContextHarness = () => {
  const account = useAccountContext();
  const services = useUserServices();
  return (
    <output>
      {account ? 'context-present' : 'context-null'}-{services.length}
    </output>
  );
};

const meta = preview.meta({ component: AccountContextHarness });

export const ReturnsNullWithoutProviders = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('context-null-0')).toBeVisible();
  },
});

export const MergesProvidedContexts = meta.story({
  render: () => (
    <AccountStateCtx.Provider value={{ details: null }}>
      <AccountDispatchCtx.Provider
        value={{
          setAgree: fn(),
          setCompleted: fn(),
          setContactCompleted: fn(),
          setDefaultOrganisationId: fn(),
          setTargetOrganisation: fn(),
          setOrganisationAndBranch: fn(),
          setShowBranchSelector: fn(),
          setShowRFQSelectModal: fn(),
          setUserProfile: () => Promise.resolve(true),
        }}
      >
        <AccountContextHarness />
      </AccountDispatchCtx.Provider>
    </AccountStateCtx.Provider>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('context-present-0')).toBeVisible();
  },
});
