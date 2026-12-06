import { User } from '@react-aria/test-utils';
import { screen } from '@testing-library/react';

const reactAriaUser = new User({ interactionType: 'mouse' });

export const triggerReactAriaTab = async (
  tablistName: string,
  tabName: string,
) => {
  const tablist = screen.getByRole('tablist', { name: tablistName });
  const tabs = reactAriaUser.createTester('Tabs', { root: tablist });

  await tabs.triggerTab({ tab: tabName });
};
