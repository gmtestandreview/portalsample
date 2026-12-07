import type React from 'react';
import { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import {
  FormStepStatus,
  type FormStepStatusDto,
} from '../../../../../ClientApp/src/api/web-api-client';
import {
  AccountStateCtx,
  AccountDispatchCtx,
} from '../../../../../ClientApp/src/authentication/accountContext';
import RhfWizardRoutedStep from '../../../../../ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep';
import type { RhfWizardRoutedStepProps } from '../../../../../ClientApp/src/components/forms/WizardForm/RhfWizardRoutedStep';
import WizardStep from '../../../../../ClientApp/src/components/forms/WizardForm/WizardStep';
import type {
  DiscardProps,
  FormValues,
} from '../../../../../ClientApp/src/components/forms/types';
import RhfTextInput from '../../../../../ClientApp/src/components/Inputs/RhfTextInput';
import { getDashboardNotification } from '../../../../../ClientApp/src/storage/notification';

type SaveHandler = NonNullable<
  RhfWizardRoutedStepProps<FormValues>['onSaveAndNext']
>;
type ExitHandler = NonNullable<
  RhfWizardRoutedStepProps<FormValues>['onSaveAndExit']
>;
type LoadStepHandler = RhfWizardRoutedStepProps<FormValues>['loadStepValues'];
import { defined } from '../../../helpers/defined';
import {
  createMockWizardAccountDispatch,
  MOCK_WIZARD_ACCOUNT_STATE,
} from '../../../helpers/wizardAccountContextMocks';

// ── Test helpers ─────────────────────────────────────────────────────────────

const mockDispatch = createMockWizardAccountDispatch();

interface AccountOverride {
  state: typeof MOCK_WIZARD_ACCOUNT_STATE;
  dispatch: typeof mockDispatch | null;
}

const DEFAULT_ACCOUNT: AccountOverride = {
  state: MOCK_WIZARD_ACCOUNT_STATE,
  dispatch: mockDispatch,
};

function AccountProviders({
  children,
  account = DEFAULT_ACCOUNT,
}: Readonly<{ children: React.ReactNode; account?: AccountOverride }>) {
  return (
    <AccountStateCtx.Provider value={account.state}>
      <AccountDispatchCtx.Provider value={account.dispatch}>
        {children}
      </AccountDispatchCtx.Provider>
    </AccountStateCtx.Provider>
  );
}

function makeStepElement() {
  // A minimal React element whose .props satisfy WizardStepProps reads inside
  // WizardRoutedStep (title, location, stepStatuses used by render guards).
  return (
    <WizardStep
      title='Test Step'
      location='/step-1'
      stepStatuses={[{ status: FormStepStatus.NotStarted }]}
      loadStepValues={() => Promise.resolve({ stepValues: {} })}
      bannerTitle='Test'
      initialValues={{}}
    />
  );
}

function makeStepElementAt(location: string, title: string) {
  return (
    <WizardStep
      title={title}
      location={location}
      stepStatuses={[{ status: FormStepStatus.NotStarted }]}
      loadStepValues={() => Promise.resolve({ stepValues: {} })}
      bannerTitle='Test'
      initialValues={{}}
    />
  );
}

function buildStepProps(
  propsOverride: Partial<RhfWizardRoutedStepProps<FormValues>> = {},
): RhfWizardRoutedStepProps<FormValues> {
  const defaultStatuses: FormStepStatusDto[] = [
    { status: FormStepStatus.NotStarted },
  ];

  return {
    title: 'Test Step',
    location: '/step-1',
    url: '',
    initialValues: {},
    stepStatuses: defaultStatuses,
    loadStepValues: () => Promise.resolve({ stepValues: {} }),
    allSteps: [makeStepElement()],
    currentStepIndex: 0,
    locationOnCompletion: '/done',
    bannerTitle: 'Test Wizard',
    ...propsOverride,
  };
}

const TARGET_ROUTES = [
  { path: '/not-found', element: <div>Not Found Page</div> },
  { path: '/server-error', element: <div>Server Error Page</div> },
  { path: '/dashboard', element: <div>Dashboard Page</div> },
  { path: '/sign-out', element: <div>Sign Out Page</div> },
  { path: '/done', element: <div>Done Page</div> },
];

function makeRouter(
  propsOverride: Partial<RhfWizardRoutedStepProps<FormValues>>,
  extraRoutes: { path: string; element: React.ReactNode }[] = [],
  account: AccountOverride = DEFAULT_ACCOUNT,
) {
  return createMemoryRouter(
    [
      {
        path: '/step-1',
        element: (
          <AccountProviders account={account}>
            <RhfWizardRoutedStep {...buildStepProps(propsOverride)} />
          </AccountProviders>
        ),
      },
      ...TARGET_ROUTES,
      ...extraRoutes,
    ],
    { initialEntries: ['/step-1'] },
  );
}

function renderStep(
  propsOverride: Partial<RhfWizardRoutedStepProps<FormValues>> = {},
  extraRoutes: { path: string; element: React.ReactNode }[] = [],
  account: AccountOverride = DEFAULT_ACCOUNT,
) {
  render(
    <RouterProvider router={makeRouter(propsOverride, extraRoutes, account)} />,
  );
}

async function clickTestId(testId: string) {
  const user = userEvent.setup();
  await user.click(await screen.findByTestId(testId));
}

type StepPropsBuilder = (
  callbackVersion: number,
  loadStepValues: LoadStepHandler,
) => Partial<RhfWizardRoutedStepProps<FormValues>>;

function CallbackChangeHarness({
  buttonLabel,
  loadStepValues,
  buildOverride,
}: Readonly<{
  buttonLabel: string;
  loadStepValues: LoadStepHandler;
  buildOverride: StepPropsBuilder;
}>) {
  const [callbackVersion, setCallbackVersion] = useState(0);

  return (
    <AccountProviders>
      <button
        type='button'
        onClick={() => {
          setCallbackVersion((currentVersion) => currentVersion + 1);
        }}
      >
        {buttonLabel}
      </button>
      <RhfWizardRoutedStep
        {...buildStepProps(buildOverride(callbackVersion, loadStepValues))}
      />
    </AccountProviders>
  );
}

const CALLBACK_IDENTITY_CASES: {
  title: string;
  buttonLabel: string;
  buildOverride: StepPropsBuilder;
}[] = [
  {
    title: 'redirection',
    buttonLabel: 'Change redirect callback',
    buildOverride: (callbackVersion, loadStepValues) => ({
      loadStepValues,
      getRedirectionLocationOnError: () =>
        callbackVersion === 0 ? '/custom-a' : '/custom-b',
    }),
  },
  {
    title: 'load',
    buttonLabel: 'Change load callback',
    buildOverride: (_callbackVersion, loadStepValues) => ({
      loadStepValues: () => loadStepValues(),
    }),
  },
];

const ROOT_EXIT_CASES: {
  title: string;
  buildOverride: () => Partial<RhfWizardRoutedStepProps<FormValues>>;
}[] = [
  {
    title: 'exits without a save callback and defaults the destination to root',
    buildOverride: () => ({}),
  },
  {
    title:
      'falls back to root after save and exit without a configured destination',
    buildOverride: () => ({
      onSaveAndExit: vi.fn<ExitHandler>().mockResolvedValue(undefined),
    }),
  },
];

// ── Tests ─────────────────────────────────────────────────────────────────────

const resetWizardRoutedStepIntegration = () => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
};

describe('wizardRoutedStep — error navigation', () => {
  it('navigates to /not-found when loadStepValues throws a 404', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep({
      loadStepValues: vi
        .fn<LoadStepHandler>()
        .mockRejectedValue({ status: 404, title: 'Not Found' }),
    });

    await waitFor(() => {
      expect(screen.getByText('Not Found Page')).toBeInTheDocument();
    });
  });

  it('navigates to /server-error when loadStepValues throws an unrecognised error — restores suppressed silent failure', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep({
      loadStepValues: vi
        .fn<LoadStepHandler>()
        .mockRejectedValue({ status: 500, title: 'Internal Server Error' }),
    });

    await waitFor(() => {
      expect(screen.getByText('Server Error Page')).toBeInTheDocument();
    });
  });

  it('navigates to a custom redirect URL when getRedirectionLocationOnError returns one', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep(
      {
        loadStepValues: vi
          .fn<LoadStepHandler>()
          .mockRejectedValue({ status: 404, title: 'Not Found' }),
        getRedirectionLocationOnError: () => '/custom-gone',
      },
      [{ path: '/custom-gone', element: <div>Custom Gone Page</div> }],
    );

    await waitFor(() => {
      expect(screen.getByText('Custom Gone Page')).toBeInTheDocument();
    });
  });

  it.each(CALLBACK_IDENTITY_CASES)(
    'does not reload step values when the $title callback identity changes',
    async ({ buttonLabel, buildOverride }) => {
      expect.hasAssertions();

      resetWizardRoutedStepIntegration();

      const loadStepValues = vi
        .fn<LoadStepHandler>()
        .mockResolvedValue({ stepValues: {} });
      const router = createMemoryRouter(
        [
          {
            path: '/step-1',
            element: (
              <CallbackChangeHarness
                buttonLabel={buttonLabel}
                loadStepValues={loadStepValues}
                buildOverride={buildOverride}
              />
            ),
          },
          { path: '/custom-a', element: <div>Custom A</div> },
          { path: '/custom-b', element: <div>Custom B</div> },
        ],
        { initialEntries: ['/step-1'] },
      );
      render(<RouterProvider router={router} />);

      await waitFor(() => {
        expect(loadStepValues).toHaveBeenCalledTimes(1);
        expect(screen.getByTestId('form')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByRole('button', { name: buttonLabel }));

      await waitFor(() => {
        expect(loadStepValues).toHaveBeenCalledTimes(1);
      });
    },
  );

  it('rehydrates copied RFQ values when entering the instrument step', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const currentStepIndex = { value: 0 };
    const loadStepValues = vi.fn<LoadStepHandler>(() => ({
      stepValues:
        currentStepIndex.value === 1
          ? { manufacturer: 'Original Manufacturer' }
          : {},
    }));

    const CopiedRfqWizard = () => {
      const [stepIndex, setStepIndex] = useState(0);
      currentStepIndex.value = stepIndex;

      return (
        <AccountProviders>
          <button
            type='button'
            onClick={() => {
              setStepIndex(1);
            }}
          >
            Enter copied instrument step
          </button>
          <RhfWizardRoutedStep
            title='Instrument and request'
            location='/instrument-and-request'
            url='/request-for-quote/RFQ-2023-009012-COPY'
            initialValues={{}}
            stepStatuses={[
              { status: FormStepStatus.Completed },
              { status: FormStepStatus.NotStarted },
            ]}
            loadStepValues={loadStepValues}
            allSteps={[
              <WizardStep
                key='organisation'
                title='Organisation and contact'
                location='/organisation-and-contact'
                initialValues={{}}
                stepStatuses={[]}
                loadStepValues={() => Promise.resolve({ stepValues: {} })}
              >
                <RhfTextInput name='organisation' label='Organisation' />
              </WizardStep>,
              <WizardStep
                key='instrument'
                title='Instrument and request'
                location='/instrument-and-request'
                initialValues={{}}
                stepStatuses={[]}
                loadStepValues={() => Promise.resolve({ stepValues: {} })}
              >
                <RhfTextInput name='manufacturer' label='Manufacturer' />
              </WizardStep>,
            ]}
            currentStepIndex={stepIndex}
            locationOnCompletion='/done'
            bannerTitle='Request for quote'
          />
        </AccountProviders>
      );
    };

    const router = createMemoryRouter(
      [
        { path: '*', element: <CopiedRfqWizard /> },
        { path: '/done', element: <div>Done Page</div> },
      ],
      {
        initialEntries: [
          '/request-for-quote/RFQ-2023-009012-COPY/instrument-and-request',
        ],
      },
    );
    render(<RouterProvider router={router} />);

    await screen.findByLabelText('Organisation');
    fireEvent.click(
      screen.getByRole('button', { name: 'Enter copied instrument step' }),
    );

    await waitFor(() => {
      expect(loadStepValues).toHaveBeenCalledTimes(2);
      expect(screen.getByLabelText('Manufacturer')).toHaveValue(
        'Original Manufacturer',
      );
    });
  });

  it('automatically retries loadStepValues after a 409 concurrency error', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const loadStepValues = vi
      .fn<LoadStepHandler>()
      .mockRejectedValueOnce({ status: 409, title: 'Conflict' })
      .mockResolvedValue({ stepValues: {} });

    renderStep({ loadStepValues });

    // After the 409, the concurrency effect triggers a reload.
    // Wait until loadStepValues has been called twice AND the form is visible —
    // both assertions must be inside waitFor to avoid a race condition.
    await waitFor(() => {
      expect(loadStepValues).toHaveBeenCalledTimes(2);
      expect(screen.getByTestId('form')).toBeInTheDocument();
    });
  });

  it('replaces the document location with sign-out after a gone load error', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const replace = vi.fn<Location['replace']>();
    const locationMock = Object.create(globalThis.location) as Location;
    Object.defineProperty(locationMock, 'replace', {
      configurable: true,
      value: replace,
    });
    vi.spyOn(globalThis, 'location', 'get').mockReturnValue(locationMock);

    renderStep({
      loadStepValues: vi
        .fn<LoadStepHandler>()
        .mockRejectedValue({ status: 410, title: 'Gone' }),
    });

    await waitFor(() => {
      expect(replace).toHaveBeenCalledWith('/sign-out');
    });
  });

  it('resets target organisation and navigates to dashboard after third-party access is lost', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep({
      loadStepValues: vi.fn<LoadStepHandler>().mockRejectedValue({
        status: 403,
        title: 'No third-party access to this resource',
      }),
    });

    await waitFor(() => {
      expect(screen.getByText('Dashboard Page')).toBeInTheDocument();
    });

    expect(mockDispatch.setTargetOrganisation).toHaveBeenCalledWith(
      '12345678901',
      'Test Org',
    );
  });

  it('handles lost third-party access without account dispatch', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep(
      {
        loadStepValues: vi.fn<LoadStepHandler>().mockRejectedValue({
          status: 403,
          title: 'No third-party access to this resource',
        }),
      },
      [],
      { ...DEFAULT_ACCOUNT, dispatch: null },
    );

    await waitFor(() => {
      expect(screen.getByText('Dashboard Page')).toBeInTheDocument();
    });

    expect(mockDispatch.setTargetOrganisation).not.toHaveBeenCalled();
  });

  it('uses empty account values when resetting third-party access', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const accountWithoutOrganisation = {
      ...MOCK_WIZARD_ACCOUNT_STATE,
      details: {
        ...MOCK_WIZARD_ACCOUNT_STATE.details,
        abn: undefined,
        organisation: undefined,
      },
    };
    renderStep(
      {
        loadStepValues: vi.fn<LoadStepHandler>().mockRejectedValue({
          status: 403,
          title: 'No third-party access to this resource',
        }),
      },
      [],
      {
        ...DEFAULT_ACCOUNT,
        state:
          accountWithoutOrganisation as unknown as typeof MOCK_WIZARD_ACCOUNT_STATE,
      },
    );

    await waitFor(() => {
      expect(screen.getByText('Dashboard Page')).toBeInTheDocument();
    });

    expect(mockDispatch.setTargetOrganisation).toHaveBeenCalledWith('', '');
  });

  it('words the lost-access notice without an organisation name when none is held', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const accountWithoutTarget = {
      ...MOCK_WIZARD_ACCOUNT_STATE,
      details: {
        ...MOCK_WIZARD_ACCOUNT_STATE.details,
        targetOrganisation: undefined,
      },
    };
    renderStep(
      {
        loadStepValues: vi.fn<LoadStepHandler>().mockRejectedValue({
          status: 403,
          title: 'No third-party access to this resource',
        }),
      },
      [],
      {
        ...DEFAULT_ACCOUNT,
        state:
          accountWithoutTarget as unknown as typeof MOCK_WIZARD_ACCOUNT_STATE,
      },
    );

    await waitFor(() => {
      expect(screen.getByText('Dashboard Page')).toBeInTheDocument();
    });

    expect(getDashboardNotification()?.message).toBe(
      'You no longer have access to the records for . Your changes have not been saved.',
    );
  });

  it('keeps rendering after an aborted load request', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep({
      loadStepValues: vi
        .fn<LoadStepHandler>()
        .mockRejectedValue(new DOMException('Aborted', 'AbortError')),
    });

    await waitFor(() => {
      expect(screen.getByTestId('form')).toBeInTheDocument();
    });
  });

  it('redirects to the first incomplete prior step', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const steps = [
      makeStepElementAt('/step-1', 'First'),
      makeStepElementAt('/step-2', 'Second'),
    ];
    const router = createMemoryRouter(
      [
        {
          path: '/step-2',
          element: (
            <AccountProviders>
              <RhfWizardRoutedStep
                title='Second'
                location='/step-2'
                url=''
                initialValues={{}}
                stepStatuses={[
                  { status: FormStepStatus.NotStarted },
                  { status: FormStepStatus.NotStarted },
                ]}
                loadStepValues={() => Promise.resolve({ stepValues: {} })}
                allSteps={steps}
                currentStepIndex={1}
                locationOnCompletion='/done'
              />
            </AccountProviders>
          ),
        },
        { path: '/step-1', element: <div>First Step Page</div> },
      ],
      { initialEntries: ['/step-2'] },
    );

    render(<RouterProvider router={router} />);
    await waitFor(() => {
      expect(screen.getByText('First Step Page')).toBeInTheDocument();
    });
  });
});

describe('wizardRoutedStep — prop mutation fix', () => {
  it('does not mutate the original FormStepStatusDto on successful step save', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const originalDto: FormStepStatusDto = {
      status: FormStepStatus.NotStarted,
    };
    const stepStatuses: FormStepStatusDto[] = [originalDto];
    const onSaveAndNext = vi.fn<SaveHandler>().mockResolvedValue({});

    renderStep({
      stepStatuses,
      onSaveAndNext,
      loadStepValues: () => Promise.resolve({ stepValues: {} }),
      locationOnCompletion: '/done',
    });

    // Wait for the loading spinner to go away and the form to be ready
    await waitFor(() => {
      expect(screen.getByTestId('form')).toBeInTheDocument();
    });

    const submitButton = screen.getByTestId('save-and-next-button');
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(onSaveAndNext).toHaveBeenCalledTimes(1);
    });

    // The fix: the original DTO object must NOT be mutated
    expect(originalDto.status).toBe(FormStepStatus.NotStarted);
    // The array element at index 0 is now a different object
    expect(stepStatuses[0]).not.toBe(originalDto);
    // And it has the updated status
    expect(defined(stepStatuses[0], 'first step status').status).toBe(
      FormStepStatus.Completed,
    );
  });

  it('navigates to the next step using a returned base URL and reports dirty values', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const user = userEvent.setup();
    const onSaveAndNext = vi
      .fn<SaveHandler>()
      .mockResolvedValue({ baseUrl: '/alternate' });
    const steps = [
      makeStepElementAt('/step-1', 'First'),
      makeStepElementAt('/step-2', 'Second'),
    ];
    renderStep(
      {
        initialValues: { name: 'initial' },
        loadStepValues: () =>
          Promise.resolve({ stepValues: { name: 'loaded' } }),
        allSteps: steps,
        stepStatuses: [
          { status: FormStepStatus.NotStarted },
          { status: FormStepStatus.NotStarted },
        ],
        onSaveAndNext,
      },
      [
        {
          path: '/alternate/step-2',
          element: <div>Alternate Second Step</div>,
        },
      ],
    );

    await waitFor(() => {
      expect(screen.getByTestId('form')).toBeInTheDocument();
    });
    await user.click(screen.getByTestId('save-and-next-button'));

    await waitFor(() => {
      expect(screen.getByText('Alternate Second Step')).toBeInTheDocument();
    });

    expect(onSaveAndNext).toHaveBeenCalledWith(
      { name: 'loaded' },
      false,
      expect.any(AbortSignal),
    );
  });

  it('saves and exits to the configured location with dirty values', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const onSaveAndExit = vi.fn<ExitHandler>().mockResolvedValue(undefined);
    renderStep(
      {
        initialValues: { name: 'initial' },
        loadStepValues: () =>
          Promise.resolve({ stepValues: { name: 'loaded' } }),
        onSaveAndExit,
        canSaveDraft: true,
        locationAfterExit: '/after-exit',
      },
      [{ path: '/after-exit', element: <div>After Exit Page</div> }],
    );

    await clickTestId('save-and-exit-button');

    await waitFor(() => {
      expect(screen.getByText('After Exit Page')).toBeInTheDocument();
    });

    expect(onSaveAndExit).toHaveBeenCalledWith(
      { name: 'loaded' },
      false,
      expect.any(AbortSignal),
    );
  });

  it.each(ROOT_EXIT_CASES)('$title', async ({ buildOverride }) => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep({ ...buildOverride(), canSaveDraft: true }, [
      { path: '/', element: <div>Root Page</div> },
    ]);

    await clickTestId('save-and-exit-button');

    await waitFor(() => {
      expect(screen.getByText('Root Page')).toBeInTheDocument();
    });
  });

  it('renders update server and WAF errors from failed submissions', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const onSaveAndNext = vi
      .fn<SaveHandler>()
      .mockRejectedValueOnce({ status: 500, title: 'Failure' })
      .mockRejectedValueOnce({
        status: 403,
        title: 'Forbidden',
        headers: { server: 'Microsoft-Azure-Application-Gateway/v2' },
      });
    renderStep({ onSaveAndNext });

    await clickTestId('save-and-next-button');

    await expect(
      screen.findByText('Server error'),
    ).resolves.toBeInTheDocument();

    await clickTestId('save-and-next-button');

    await expect(
      screen.findByText(/form contains invalid characters/i),
    ).resolves.toBeInTheDocument();
  });

  it('keeps the form visible when save-and-exit fails', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const onSaveAndExit = vi
      .fn<ExitHandler>()
      .mockRejectedValue({ status: 500, title: 'Failure' });
    renderStep({
      onSaveAndExit,
      canSaveDraft: true,
    });

    await clickTestId('save-and-exit-button');

    await expect(
      screen.findByText('Server error'),
    ).resolves.toBeInTheDocument();
    expect(screen.getByTestId('form')).toBeInTheDocument();
  });

  it('does nothing on submit when no save-and-next callback is configured', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep();

    await clickTestId('save-and-next-button');

    expect(screen.getByTestId('form')).toBeInTheDocument();
  });

  it('runs discard and cancel callbacks before navigating', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const onDiscard = vi.fn<NonNullable<DiscardProps['onDiscard']>>();
    const onCancel = vi.fn<NonNullable<DiscardProps['onCancel']>>();
    renderStep(
      {
        discard: {
          showCancelButton: true,
          cancelButtonTitle: 'Cancel wizard',
          onDiscard,
          onCancel,
          locationOnCancel: '/cancelled',
        },
      },
      [{ path: '/cancelled', element: <div>Cancelled Page</div> }],
    );

    await clickTestId('cancel-button');

    await waitFor(() => {
      expect(screen.getByText('Cancelled Page')).toBeInTheDocument();
    });

    expect(onDiscard).toHaveBeenCalledWith();
    expect(onCancel).toHaveBeenCalledWith();
  });

  it('uses the discard location and hides the save-and-next button', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    const user = userEvent.setup();
    renderStep(
      {
        showSaveAndNextButton: false,
        discard: {
          showCancelButton: true,
          cancelButtonTitle: 'Leave wizard',
          locationOnDiscard: '/discarded',
        },
      },
      [{ path: '/discarded', element: <div>Discarded Page</div> }],
    );

    await waitFor(() => {
      expect(screen.getByTestId('cancel-button')).toBeInTheDocument();
    });

    expect(
      screen.queryByTestId('save-and-next-button'),
    ).not.toBeInTheDocument();

    await user.click(screen.getByTestId('cancel-button'));

    await waitFor(() => {
      expect(screen.getByText('Discarded Page')).toBeInTheDocument();
    });
  });

  it('falls back to root when cancelling without a configured location', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep(
      {
        discard: {
          showCancelButton: true,
          cancelButtonTitle: 'Leave wizard',
        },
      },
      [{ path: '/', element: <div>Root Cancel Page</div> }],
    );

    await clickTestId('cancel-button');

    await waitFor(() => {
      expect(screen.getByText('Root Cancel Page')).toBeInTheDocument();
    });
  });

  it('uses the external redirect for an HTTPS discard location', async () => {
    expect.hasAssertions();

    resetWizardRoutedStepIntegration();

    renderStep({
      discard: {
        showCancelButton: true,
        cancelButtonTitle: 'Leave portal',
        locationOnDiscard: 'https://external.example.test/path',
      },
    });

    await clickTestId('cancel-button');

    expect(screen.getByTestId('form')).toBeInTheDocument();
  });
});
