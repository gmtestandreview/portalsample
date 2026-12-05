import { http, HttpResponse } from 'msw/http';
import { expect, fn, waitFor, within } from 'storybook/test';
import preview from '../../../../../.storybook/preview';
import UpdateAccount from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import {
  clearDashboardNotification,
  getDashboardNotification,
} from '../../../storage/notification';

const ORGANISATION_ID = 42;
const SAVE_BUTTON_NAME = 'Save and close';
const CONFIRMATION_TITLE = 'Update organisation confirmation';

const accountStepValues = {
  id: ORGANISATION_ID,
  abn: '12345678901',
  name: 'Calibration Services Pty Ltd',
  businessOrTradingName: 'Calibration Services',
  branchOrLocationName: 'Sydney Laboratory',
  businessWebsiteAddress: 'https://example.gov.au',
  isDefaultOrganisation: false,
  streetAddress: {
    line1: '1 Example Street',
    suburb: 'Sydney',
    state: 'NSW',
    postcode: '2000',
    isManuallyEntered: true,
  },
  postalAddressSameAsStreetAddress: true,
  contact: {},
  status: 'NotStarted',
};

interface UpdateAccountObservations {
  loadedOrganisationIds: (string | readonly string[] | undefined)[];
  savedBodies: unknown[];
}

const state: { observed: UpdateAccountObservations } = {
  observed: { loadedOrganisationIds: [], savedBodies: [] },
};

const resetObservations = () => {
  state.observed = { loadedOrganisationIds: [], savedBodies: [] };
};

const accountHandlers = ({ saveStatus = 204 } = {}) => [
  http.get('/api/forms/accounts/:organisationId', ({ params }) => {
    state.observed.loadedOrganisationIds.push(params['organisationId']);
    return HttpResponse.json({
      id: ORGANISATION_ID,
      stepValues: accountStepValues,
    });
  }),
  http.put(
    '/api/forms/accounts/create-account/complete',
    async ({ request }) => {
      state.observed.savedBodies.push(await request.json());
      return saveStatus === 204
        ? new HttpResponse(null, { status: saveStatus })
        : HttpResponse.json({ status: saveStatus }, { status: saveStatus });
    },
  ),
];

const meta = preview.meta({
  title: 'Routes/Account/Update',
  component: UpdateAccount,
  decorators: [withPortalProviders],
  beforeEach: () => {
    resetObservations();
    return resetObservations;
  },
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      routePath: '/update-organisation/:id/*',
      initialEntries: [`/update-organisation/${ORGANISATION_ID}`],
      destinationRoutes: [
        { path: '/', element: <h1>Home destination</h1> },
        { path: '/not-found', element: <h1>Not found destination</h1> },
      ],
    },
  },
});

export const LoadsOrganisationForEditing = meta.story({
  parameters: { docs: { story: { inline: false } } },
  beforeEach({ msw }) {
    msw.use(...accountHandlers());
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByDisplayValue('Calibration Services'),
    ).toBeVisible();

    await expect(state.observed.loadedOrganisationIds).toEqual([
      String(ORGANISATION_ID),
    ]);
    await expect(
      canvas.getByLabelText('Business or Trading name (optional)'),
    ).toHaveValue('Calibration Services');
  },
});

export const ConfirmationCancelThenConfirmSaves = meta.story({
  parameters: { docs: { story: { inline: false } } },
  beforeEach({ msw }) {
    msw.use(...accountHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByDisplayValue('Calibration Services');
    await userEvent.click(
      await canvas.findByRole('button', { name: SAVE_BUTTON_NAME }),
    );

    const dialog = await within(document.body).findByRole('dialog', {
      name: CONFIRMATION_TITLE,
    });
    await userEvent.click(
      within(dialog).getByRole('button', { name: 'No, cancel' }),
    );

    await waitFor(() =>
      expect(
        within(document.body).queryByRole('dialog'),
      ).not.toBeInTheDocument(),
    );

    await expect(state.observed.savedBodies).toHaveLength(0);

    await userEvent.click(
      await canvas.findByRole('button', { name: SAVE_BUTTON_NAME }),
    );
    await userEvent.click(
      within(
        await within(document.body).findByRole('dialog', {
          name: CONFIRMATION_TITLE,
        }),
      ).getByRole('button', { name: 'Yes, submit' }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Home destination' }),
    ).toBeVisible();
    await expect(state.observed.savedBodies).toHaveLength(1);
    await expect(state.observed.savedBodies[0]).toEqual({
      formStep: accountStepValues,
    });
  },
});

export const PostalAddressFollowsSameAsStreetToggle = meta.story({
  parameters: { docs: { story: { inline: false } } },
  beforeEach({ msw }) {
    msw.use(...accountHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByDisplayValue('Calibration Services');
    const sameAsStreet = canvas.getByRole('checkbox', {
      name: 'Same as street address',
    });

    await expect(sameAsStreet).toBeChecked();
    await expect(
      canvas.queryByRole('combobox', { name: 'Postal address' }),
    ).not.toBeInTheDocument();

    await userEvent.click(sameAsStreet);

    await expect(
      await canvas.findByRole('combobox', { name: 'Postal address' }),
    ).toBeVisible();

    await userEvent.click(sameAsStreet);

    await waitFor(() =>
      expect(
        canvas.queryByRole('combobox', { name: 'Postal address' }),
      ).not.toBeInTheDocument(),
    );
  },
});

export const MalformedIdIsNotFound = meta.story({
  parameters: {
    portal: { initialEntries: ['/update-organisation/not-a-number'] },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Not found destination' }),
    ).toBeVisible();
    await expect(state.observed.loadedOrganisationIds).toHaveLength(0);
  },
});

export const NonPositiveIdIsNotFound = meta.story({
  parameters: {
    portal: { initialEntries: ['/update-organisation/0'] },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Not found destination' }),
    ).toBeVisible();
    await expect(state.observed.loadedOrganisationIds).toHaveLength(0);
  },
});

export const PreconditionFailureShowsBranchConflict = meta.story({
  parameters: { docs: { story: { inline: false } } },
  beforeEach({ msw }) {
    clearDashboardNotification();
    msw.use(...accountHandlers({ saveStatus: 412 }));
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByDisplayValue('Calibration Services');
    await userEvent.click(
      canvas.getByRole('button', { name: SAVE_BUTTON_NAME }),
    );
    await userEvent.click(
      within(
        await within(document.body).findByRole('dialog', {
          name: CONFIRMATION_TITLE,
        }),
      ).getByRole('button', { name: 'Yes, submit' }),
    );

    await canvas.findByRole('heading', { name: 'Home destination' });
    await expect(getDashboardNotification()).toMatchObject({
      message:
        'This branch/location name already exists. Please enter a unique branch/location name.',
    });
  },
});

export const SaveFailureShowsGenericError = meta.story({
  parameters: { docs: { story: { inline: false } } },
  beforeEach({ msw }) {
    clearDashboardNotification();
    msw.use(...accountHandlers({ saveStatus: 500 }));
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByDisplayValue('Calibration Services');
    await userEvent.click(
      canvas.getByRole('button', { name: SAVE_BUTTON_NAME }),
    );
    await userEvent.click(
      within(
        await within(document.body).findByRole('dialog', {
          name: CONFIRMATION_TITLE,
        }),
      ).getByRole('button', { name: 'Yes, submit' }),
    );

    await canvas.findByRole('heading', { name: 'Home destination' });
    await expect(getDashboardNotification()).toMatchObject({
      message: 'There was an error saving your organisation.',
    });
  },
});

const setCompleted = fn();
const setOrganisationAndBranch = fn();

export const DefaultOrganisationUpdatesAccountContext = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      accountDetails: { defaultOrganisationId: ORGANISATION_ID },
      accountDispatch: { setCompleted, setOrganisationAndBranch },
    },
  },
  beforeEach({ msw }) {
    setCompleted.mockClear();
    setOrganisationAndBranch.mockClear();
    msw.use(...accountHandlers());
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByDisplayValue('Calibration Services');
    await userEvent.click(
      canvas.getByRole('button', { name: SAVE_BUTTON_NAME }),
    );
    await userEvent.click(
      within(
        await within(document.body).findByRole('dialog', {
          name: CONFIRMATION_TITLE,
        }),
      ).getByRole('button', { name: 'Yes, submit' }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Home destination' }),
    ).toBeVisible();
    await expect(setCompleted).toHaveBeenCalledOnce();
    await expect(setOrganisationAndBranch).toHaveBeenCalledWith(
      accountStepValues.name,
      accountStepValues.businessOrTradingName,
      accountStepValues.branchOrLocationName,
    );
  },
});

export const MissingOptionalNamesUseEmptyContextValues = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      accountDetails: { defaultOrganisationId: ORGANISATION_ID },
      accountDispatch: { setCompleted, setOrganisationAndBranch },
    },
  },
  beforeEach({ msw }) {
    setCompleted.mockClear();
    setOrganisationAndBranch.mockClear();
    msw.use(
      http.get('/api/forms/accounts/:organisationId', () =>
        HttpResponse.json({
          id: ORGANISATION_ID,
          stepValues: {
            ...accountStepValues,
            businessOrTradingName: undefined,
            branchOrLocationName: undefined,
            isDefaultOrganisation: true,
          },
        }),
      ),
      ...accountHandlers().slice(1),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByDisplayValue('Calibration Services Pty Ltd');
    await userEvent.click(
      canvas.getByRole('button', { name: SAVE_BUTTON_NAME }),
    );
    await userEvent.click(
      within(
        await within(document.body).findByRole('dialog', {
          name: CONFIRMATION_TITLE,
        }),
      ).getByRole('button', { name: 'Yes, submit' }),
    );
    await expect(
      await canvas.findByRole('heading', { name: 'Home destination' }),
    ).toBeVisible();
    await expect(setCompleted).toHaveBeenCalledOnce();
    await expect(setOrganisationAndBranch).toHaveBeenCalledWith(
      accountStepValues.name,
      '',
      '',
    );
  },
});
