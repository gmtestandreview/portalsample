import preview from '../../../../.storybook/preview';
import { ServiceType } from '../../api/web-api-client';
import type { UserProfileDto } from '../../api/web-api-client';
import { http, HttpResponse } from 'msw';
import { expect, fn, waitFor } from 'storybook/test';
import { serviceResponses } from '../../storybook/storybookFixtures';
import ServicesWeOffer from './index';
import { withPortalProviders } from '../../storybook/storybookHarness';

let completeServiceRequest: (() => void) | undefined;
let hasCompletedServiceRequest = false;

const noExistingServices = {
  portal: {
    accountDetails: { userProfile: { services: [] } },
  },
};

const unknownServiceType = 'Unrecognized service';
const saveUnknownService = fn(() => Promise.resolve(true));
const saveServiceEntries = fn<
  (profile: UserProfileDto | undefined) => Promise<boolean>
>(() => Promise.resolve(true));

const meta = preview.meta({
  title: 'Routes/ServicesWeOffer',
  component: ServicesWeOffer,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      initialEntries: ['/services-we-offer'],
    },
  },
});

export const Default = meta.story({
  parameters: noExistingServices,
  play: async ({ canvas, canvasElement }) => {
    await waitFor(() =>
      expect(canvasElement.querySelector('[aria-live="off"]')).toHaveAttribute(
        'aria-busy',
        'false',
      ),
    );
    await expect(
      canvas.getByRole('heading', { name: 'Services we offer' }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole('radio', { name: 'Testing and calibration' }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole('radio', { name: 'Pattern approval' }),
    ).toBeInTheDocument();
  },
});

export const SaveValidationAndSelection = meta.story({
  parameters: noExistingServices,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitFor(() =>
      expect(
        canvas.getByRole('button', { name: 'Save and continue' }),
      ).toBeEnabled(),
    );

    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and continue' }),
    );
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'You must select a default NMI service',
    );

    await userEvent.click(
      canvas.getByRole('radio', { name: 'Testing and calibration' }),
    );
    await expect(
      canvasElement.querySelector('input[type="checkbox"]'),
    ).toBeChecked();

    const serviceCheckboxes = canvasElement.querySelectorAll<HTMLInputElement>(
      'input[type="checkbox"]',
    );
    await userEvent.click(serviceCheckboxes.item(1));
    await userEvent.click(serviceCheckboxes.item(0));
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and continue' }),
    );
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'You must select a default NMI service',
    );

    await userEvent.click(
      canvas.getByRole('radio', { name: 'Pattern approval' }),
    );

    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and continue' }),
    );
    await waitFor(() =>
      expect(canvas.queryByRole('alert')).not.toBeInTheDocument(),
    );
  },
});

export const SaveFailureKeepsTheSelectorAvailable = meta.story({
  parameters: {
    portal: {
      accountDetails: { userProfile: { services: [] } },
      accountDispatch: {
        setUserProfile: () =>
          Promise.reject(new Error('The profile update did not complete.')),
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(
        canvas.getByRole('radio', { name: 'Pattern approval' }),
      ).toBeEnabled(),
    );
    await userEvent.click(
      canvas.getByRole('radio', { name: 'Pattern approval' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and continue' }),
    );
    await expect(
      canvas.getByRole('heading', { name: 'Services we offer' }),
    ).toBeInTheDocument();
  },
});

export const ServiceLookupFailure = meta.story({
  parameters: noExistingServices,
  beforeEach: ({ msw }) => {
    msw.use(http.get('/api/lookup/services', () => HttpResponse.error()));
  },
  play: async ({ canvas, canvasElement }) => {
    await waitFor(() =>
      expect(canvasElement.querySelector('[aria-live="off"]')).toHaveAttribute(
        'aria-busy',
        'false',
      ),
    );
    await expect(
      canvas.getByRole('heading', {
        name: 'Select the NMI services that best apply to your business',
      }),
    ).toBeInTheDocument();
    await expect(canvas.queryByRole('radio')).not.toBeInTheDocument();
  },
});

export const CheckingAssignedServices = meta.story({
  parameters: {
    portal: {
      accountDetails: { userProfile: { services: undefined } },
    },
  },
  beforeEach: ({ msw }) => {
    hasCompletedServiceRequest = false;
    const serviceRequest = new Promise<void>((resolve) => {
      completeServiceRequest = resolve;
    });
    msw.use(
      http.get('/api/lookup/services', async () => {
        await serviceRequest;
        hasCompletedServiceRequest = true;
        return HttpResponse.json(serviceResponses);
      }),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText('Checking assigned services...'),
    ).toBeInTheDocument();
    completeServiceRequest?.();
    await waitFor(() => expect(hasCompletedServiceRequest).toBe(true));
  },
});

export const RedirectsToTestingDashboard = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: {
          services: [
            {
              service: ServiceType.TestingCalibration,
              isActive: true,
              isDefault: true,
            },
          ],
        },
      },
      destinationRoutes: [
        { path: '/dashboard', element: <h1>Testing dashboard reached</h1> },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.findByRole('heading', { name: 'Testing dashboard reached' }),
    ).resolves.toBeInTheDocument();
  },
});

export const RedirectsToPatternApprovalDashboard = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: {
          services: [
            {
              service: ServiceType.PatternApproval,
              isActive: true,
              isDefault: true,
            },
          ],
        },
      },
      destinationRoutes: [
        {
          path: '/dashboard-ta',
          element: <h1>Pattern approval dashboard reached</h1>,
        },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.findByRole('heading', {
        name: 'Pattern approval dashboard reached',
      }),
    ).resolves.toBeInTheDocument();
  },
});

export const UnknownDefaultServiceLeavesTheSelectorRoute = meta.story({
  parameters: {
    portal: {
      accountDetails: {
        userProfile: {
          services: [
            {
              service: unknownServiceType,
              isActive: true,
              isDefault: true,
            },
          ],
        },
      },
    },
  },
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(
        canvas.queryByRole('heading', { name: 'Services we offer' }),
      ).not.toBeInTheDocument(),
    );
  },
});

export const CancelReturnsToTheExistingDefaultDashboard = meta.story({
  parameters: {
    portal: {
      initialEntries: ['/services-we-offer?mode=manage'],
      accountDetails: {
        userProfile: {
          services: [
            {
              service: ServiceType.TestingCalibration,
              isActive: true,
              isDefault: true,
            },
          ],
        },
      },
      destinationRoutes: [
        { path: '/dashboard', element: <h1>Testing dashboard reached</h1> },
      ],
    },
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(
        canvas.getByRole('radio', { name: 'Testing and calibration' }),
      ).toBeEnabled(),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }));
    await expect(
      canvas.findByRole('heading', { name: 'Testing dashboard reached' }),
    ).resolves.toBeInTheDocument();
  },
});

export const InactiveSavedServiceCanBeSelectedAsDefault = meta.story({
  parameters: {
    portal: {
      initialEntries: ['/services-we-offer?mode=manage'],
      accountDetails: {
        userProfile: {
          services: [
            {
              service: ServiceType.TestingCalibration,
              isActive: false,
              isDefault: false,
            },
          ],
        },
      },
      destinationRoutes: [
        { path: '/dashboard', element: <h1>Testing dashboard reached</h1> },
      ],
    },
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const saveButton = await canvas.findByRole('button', {
      name: 'Save and continue',
    });
    await waitFor(() => expect(saveButton).toBeEnabled());
    await expect(
      canvasElement
        .querySelectorAll<HTMLInputElement>('input[type="checkbox"]')
        .item(0),
    ).not.toBeChecked();

    await userEvent.click(saveButton);
    await expect(canvas.getByRole('alert')).toBeInTheDocument();

    await userEvent.click(
      canvas.getByRole('radio', { name: 'Testing and calibration' }),
    );
    await userEvent.click(saveButton);
    await expect(
      canvas.findByRole('heading', { name: 'Testing dashboard reached' }),
    ).resolves.toBeInTheDocument();
  },
});

export const MissingSavedActiveValueDefaultsToUnchecked = meta.story({
  parameters: {
    portal: {
      initialEntries: ['/services-we-offer?mode=manage'],
      accountDetails: {
        userProfile: {
          services: [
            {
              service: ServiceType.TestingCalibration,
              isActive: undefined,
              isDefault: true,
            },
          ],
        },
      },
      destinationRoutes: [
        {
          path: '/dashboard-ta',
          element: <h1>Pattern approval dashboard reached</h1>,
        },
      ],
    },
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const testingCalibrationRadio = await canvas.findByRole('radio', {
      name: 'Testing and calibration',
    });
    await expect(testingCalibrationRadio).toBeChecked();
    await expect(
      canvasElement
        .querySelectorAll<HTMLInputElement>('input[type="checkbox"]')
        .item(0),
    ).not.toBeChecked();

    await userEvent.click(
      canvas.getByRole('radio', { name: 'Pattern approval' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and continue' }),
    );
    await expect(
      canvas.findByRole('heading', {
        name: 'Pattern approval dashboard reached',
      }),
    ).resolves.toBeInTheDocument();
  },
});

export const HiddenCancelGuardShowsAnErrorWithoutAnOriginalDefault = meta.story(
  {
    parameters: noExistingServices,
    play: async ({ canvas, canvasElement }) => {
      await waitFor(() =>
        expect(
          canvas.getByRole('button', { name: 'Save and continue' }),
        ).toBeEnabled(),
      );
      canvasElement
        .querySelector<HTMLButtonElement>(
          '[data-testid="go-to-dashboard-button"]',
        )
        ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await expect(await canvas.findByRole('alert')).toHaveTextContent(
        'You must select a default NMI service',
      );
    },
  },
);

export const UnknownServiceCanBeSavedWithoutRedirect = meta.story({
  parameters: {
    ...noExistingServices,
    portal: {
      ...noExistingServices.portal,
      accountDispatch: { setUserProfile: saveUnknownService },
    },
  },
  beforeEach: ({ msw }) => {
    saveUnknownService.mockClear();
    msw.use(
      http.get('/api/lookup/services', () =>
        HttpResponse.json([
          {
            serviceType: unknownServiceType,
            title: 'Other service',
            description: 'A service not yet mapped to a dashboard.',
            meta: 'Available through the NMI portal',
            icon: 'icon-file',
          },
        ]),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole('radio', { name: 'Other service' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and continue' }),
    );
    await waitFor(() => expect(saveUnknownService).toHaveBeenCalledOnce());
    await expect(
      canvas.getByRole('heading', { name: 'Services we offer' }),
    ).toBeVisible();
  },
});

export const CancelReturnsToDefaultDashboard = meta.story({
  parameters: {
    portal: {
      initialEntries: ['/services-we-offer?mode=manage'],
      accountDetails: {
        userProfile: {
          services: [
            {
              service: ServiceType.TestingCalibration,
              isActive: true,
              isDefault: true,
            },
          ],
        },
      },
      destinationRoutes: [
        { path: '/dashboard', element: <h1>Testing dashboard reached</h1> },
      ],
    },
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Cancel' })).toBeEnabled(),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }));
    await expect(
      canvas.findByRole('heading', { name: 'Testing dashboard reached' }),
    ).resolves.toBeInTheDocument();
  },
});

export const CancelReturnsToPatternApprovalDashboard = meta.story({
  parameters: {
    portal: {
      initialEntries: ['/services-we-offer?mode=manage'],
      accountDetails: {
        userProfile: {
          services: [
            {
              service: ServiceType.PatternApproval,
              isActive: true,
              isDefault: true,
            },
          ],
        },
      },
      destinationRoutes: [
        {
          path: '/dashboard-ta',
          element: <h1>Pattern approval dashboard reached</h1>,
        },
      ],
    },
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Cancel' })).toBeEnabled(),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }));
    await expect(
      canvas.findByRole('heading', {
        name: 'Pattern approval dashboard reached',
      }),
    ).resolves.toBeInTheDocument();
  },
});

export const SavesWithServiceEntryMissingItsType = meta.story({
  parameters: {
    portal: {
      ...noExistingServices.portal,
      accountDetails: {
        userProfile: { services: [{ isActive: true, isDefault: false }] },
      },
      initialEntries: ['/services-we-offer?mode=manage'],
      accountDispatch: { setUserProfile: saveServiceEntries },
      destinationRoutes: [
        {
          path: '/dashboard-ta',
          element: <h1>Pattern approval dashboard reached</h1>,
        },
      ],
    },
  },
  beforeEach: ({ msw }) => {
    saveServiceEntries.mockClear();
    msw.use(
      http.get('/api/lookup/services', () =>
        HttpResponse.json([
          {
            title: 'Unmapped service',
            description: 'A service without a lookup identifier.',
            meta: 'Available through the NMI portal',
          },
          {
            serviceType: ServiceType.PatternApproval,
            title: 'Pattern approval',
            description: 'Pattern approval service.',
            meta: 'For manufacturers',
            icon: 'icon-file',
          },
        ]),
      ),
    );
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const patternApprovalRadio = await canvas.findByRole('radio', {
      name: 'Pattern approval',
    });
    const unmappedServiceCheckbox = canvasElement
      .querySelectorAll<HTMLInputElement>('input[id="checkbox-"]')
      .item(0);
    await expect(unmappedServiceCheckbox).toBeChecked();
    await userEvent.click(patternApprovalRadio);
    await userEvent.click(unmappedServiceCheckbox);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and continue' }),
    );
    await waitFor(() => expect(saveServiceEntries).toHaveBeenCalledOnce());
    const savedServices = saveServiceEntries.mock.calls[0]?.[0]?.services ?? [];
    await expect(
      savedServices.some(
        (service) =>
          service.service === undefined &&
          !service.isActive &&
          !service.isDefault,
      ),
    ).toBe(true);
    await expect(
      savedServices.some(
        (service) =>
          service.service === ServiceType.PatternApproval &&
          service.isActive &&
          service.isDefault,
      ),
    ).toBe(true);
    await expect(
      canvas.findByRole('heading', {
        name: 'Pattern approval dashboard reached',
      }),
    ).resolves.toBeInTheDocument();
  },
});
