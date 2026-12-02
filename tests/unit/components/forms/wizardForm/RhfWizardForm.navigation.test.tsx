import { describe, it, expect, vi, type Mock } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import '../../../helpers/wizardStepModuleMocks';
import {
  FormStepStatus,
  type FormStepStatusDto,
} from '../../../../../ClientApp/src/api/web-api-client';
import {
  AccountStateCtx,
  AccountDispatchCtx,
} from '../../../../../ClientApp/src/authentication/accountContext';
import RhfWizardForm from '../../../../../ClientApp/src/components/forms/WizardForm/RhfWizardForm';
import type { FormValues } from '../../../../../ClientApp/src/components/forms/types';
import WizardStep from '../../../../../ClientApp/src/components/forms/WizardForm/WizardStep';
import type { WizardStepProps } from '../../../../../ClientApp/src/components/forms/WizardForm/types';
import {
  createMockWizardAccountDispatch,
  MOCK_WIZARD_ACCOUNT_STATE,
} from '../../../helpers/wizardAccountContextMocks';

type SaveStepFn = NonNullable<WizardStepProps<FormValues>['onSaveAndNext']>;

const { NotStarted, Completed } = FormStepStatus;
const SPLIT_ROUTE_PATH = '/request-for-quote/:id';
const SPLIT_ROUTE_STEP_1 = '/request-for-quote/abc-123/step-1';

// ── Mocks ────────────────────────────────────────────────────────────────────

// AppLogger, WizardStep and GoogleAnalyticsTracker are mocked by
// helpers/wizardStepModuleMocks (imported above).
vi.mock(
  import('../../../../../ClientApp/src/components/SteppedNavigation'),
  (() =>
    ({
      default: () => <div data-testid='stepped-navigation' />,
    }) satisfies __ExactMockModule<__TestMockModule25>) as unknown as __DynamicPartialMockFactory<__TestMockModule25>,
);

// ── Shared mock context values ────────────────────────────────────────────────

const mockDispatch = createMockWizardAccountDispatch();

// ── Fixtures ──────────────────────────────────────────────────────────────────

// The wizard replaces entries of the array it is given, so every test needs a
// fresh array rather than a shared constant.
const makeStepStatuses = (...statuses: FormStepStatus[]): FormStepStatusDto[] =>
  statuses.map((status) => ({ status }));

const makeStep = (
  stepNumber: number,
  statuses: FormStepStatusDto[],
  onSaveAndNext: Mock<SaveStepFn>,
) => (
  <WizardStep
    title={`Step ${stepNumber}`}
    location={`/step-${stepNumber}`}
    initialValues={{}}
    stepStatuses={statuses}
    loadStepValues={() => ({ stepValues: {} })}
    onSaveAndNext={onSaveAndNext}
    bannerTitle='Test Wizard'
  >
    <div data-testid={`step-${stepNumber}-content`}>
      Step {stepNumber} Content
    </div>
  </WizardStep>
);

const makeWizardElement = (
  statuses: FormStepStatusDto[],
  step1Save: Mock<SaveStepFn>,
) => (
  <AccountStateCtx.Provider value={MOCK_WIZARD_ACCOUNT_STATE}>
    <AccountDispatchCtx.Provider value={mockDispatch}>
      <RhfWizardForm locationOnCompletion='/done' canSaveDraft={false}>
        {makeStep(1, statuses, step1Save)}
        {makeStep(2, statuses, vi.fn<SaveStepFn>().mockResolvedValue({}))}
      </RhfWizardForm>
    </AccountDispatchCtx.Provider>
  </AccountStateCtx.Provider>
);

const TERMINAL_ROUTES = [
  { path: '/done', element: <div>Done Page</div> },
  { path: '/not-found', element: <div>Not Found Page</div> },
  { path: '/server-error', element: <div>Server Error Page</div> },
];

interface TwoStepRouterOptions {
  statuses: FormStepStatusDto[];
  step1Save?: Mock<SaveStepFn>;
  routePath?: string;
  initialPath?: string;
}

// ── Router factory ────────────────────────────────────────────────────────────

function makeTwoStepRouter({
  statuses,
  step1Save = vi.fn<SaveStepFn>().mockResolvedValue({}),
  routePath = '/wizard',
  initialPath = '/wizard/step-1',
}: TwoStepRouterOptions) {
  return createMemoryRouter(
    [
      {
        path: routePath,
        children: [
          { path: '*', element: makeWizardElement(statuses, step1Save) },
        ],
      },
      ...TERMINAL_ROUTES,
    ],
    { initialEntries: [initialPath] },
  );
}

function renderWizardAtStep2(...statuses: FormStepStatus[]) {
  const router = makeTwoStepRouter({
    statuses: makeStepStatuses(...statuses),
    initialPath: '/wizard/step-2',
  });
  render(<RouterProvider router={router} />);
}

async function clickSaveAndNext(readyTestId = 'form') {
  await screen.findByTestId(readyTestId);
  await userEvent.click(screen.getByTestId('save-and-next-button'));
}

async function expectOnlyStepVisible(visibleStep: 1 | 2) {
  const hiddenStep = visibleStep === 1 ? 2 : 1;

  await expect(
    screen.findByTestId(`step-${visibleStep}-content`),
  ).resolves.toBeInTheDocument();
  expect(
    screen.queryByTestId(`step-${hiddenStep}-content`),
  ).not.toBeInTheDocument();
}

async function advanceSplitRouteToStep2(baseUrl: unknown) {
  const router = makeTwoStepRouter({
    statuses: makeStepStatuses(NotStarted, NotStarted),
    step1Save: vi.fn<SaveStepFn>().mockResolvedValue({ baseUrl }),
    routePath: SPLIT_ROUTE_PATH,
    initialPath: SPLIT_ROUTE_STEP_1,
  });
  render(<RouterProvider router={router} />);
  await clickSaveAndNext('step-1-content');
  return router;
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('wizardForm — step navigation', () => {
  const resetWizardNavigation = () => {
    vi.clearAllMocks();
  };

  it('renders step 1 content on initial load', async () => {
    expect.hasAssertions();

    resetWizardNavigation();

    const router = makeTwoStepRouter({
      statuses: makeStepStatuses(NotStarted, NotStarted),
    });
    render(<RouterProvider router={router} />);

    await expectOnlyStepVisible(1);
  });

  it('navigates forward from step 1 to step 2 after successful submit', async () => {
    expect.hasAssertions();

    resetWizardNavigation();

    const step1Save = vi.fn<SaveStepFn>().mockResolvedValue({});
    const router = makeTwoStepRouter({
      statuses: makeStepStatuses(NotStarted, NotStarted),
      step1Save,
    });
    render(<RouterProvider router={router} />);

    await clickSaveAndNext();

    await expectOnlyStepVisible(2);

    // Confirm form submission was triggered (navigation is driven by onSaveAndNext resolving)
    expect(step1Save).toHaveBeenCalledTimes(1);
  });

  it('still navigates when the current step has no status entry', async () => {
    expect.hasAssertions();

    resetWizardNavigation();

    const step1Save = vi.fn<SaveStepFn>().mockResolvedValue({});
    const router = makeTwoStepRouter({
      statuses: makeStepStatuses(),
      step1Save,
    });
    render(<RouterProvider router={router} />);

    await clickSaveAndNext();

    await expect(
      screen.findByTestId('step-2-content'),
    ).resolves.toBeInTheDocument();
    expect(step1Save).toHaveBeenCalledTimes(1);
  });

  it('navigates back from step 2 to step 1 via the back button', async () => {
    expect.hasAssertions();

    resetWizardNavigation();

    renderWizardAtStep2(Completed, NotStarted);

    await screen.findByTestId('step-2-content');
    await userEvent.click(screen.getByTestId('back-button'));

    await expectOnlyStepVisible(1);
  });

  it('linear guard: navigating directly to step 2 with step 1 incomplete redirects to step 1', async () => {
    expect.hasAssertions();

    resetWizardNavigation();

    renderWizardAtStep2(NotStarted, NotStarted);

    await expectOnlyStepVisible(1);
  });

  it('navigates to locationOnCompletion after the final step submits successfully', async () => {
    expect.hasAssertions();

    resetWizardNavigation();

    renderWizardAtStep2(Completed, NotStarted);

    await clickSaveAndNext();

    await expect(screen.findByText('Done Page')).resolves.toBeInTheDocument();
  });

  it('smoke: preserves the resolved wizard base path for split splat route step navigation', async () => {
    expect.hasAssertions();

    resetWizardNavigation();

    const router = await advanceSplitRouteToStep2('/request-for-quote/abc-123');

    await waitFor(() => {
      expect(screen.getByTestId('step-2-content')).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(
        '/request-for-quote/abc-123/step-2',
      );
    });

    await userEvent.click(screen.getByTestId('back-button'));

    await waitFor(() => {
      expect(screen.getByTestId('step-1-content')).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(
        '/request-for-quote/abc-123/step-1',
      );
    });
  });

  it('uses the root path when the resolved path is only the step location', async () => {
    expect.hasAssertions();

    resetWizardNavigation();

    const statuses = makeStepStatuses(NotStarted);
    const router = createMemoryRouter(
      [
        {
          path: '*',
          element: (
            <AccountStateCtx.Provider value={MOCK_WIZARD_ACCOUNT_STATE}>
              <AccountDispatchCtx.Provider value={mockDispatch}>
                <RhfWizardForm
                  locationOnCompletion='/done'
                  canSaveDraft={false}
                >
                  <WizardStep
                    title='Root step'
                    location='/step-1'
                    initialValues={{}}
                    stepStatuses={statuses}
                    loadStepValues={() => ({ stepValues: {} })}
                    onSaveAndNext={vi.fn<SaveStepFn>().mockResolvedValue({})}
                  >
                    <div data-testid='root-step-content'>Root step</div>
                  </WizardStep>
                </RhfWizardForm>
              </AccountDispatchCtx.Provider>
            </AccountStateCtx.Provider>
          ),
        },
        { path: '/done', element: <div>Done Page</div> },
      ],
      { initialEntries: ['/step-1'] },
    );

    render(<RouterProvider router={router} />);

    await expect(
      screen.findByTestId('root-step-content'),
    ).resolves.toBeInTheDocument();
  });

  it('keeps the current wizard path when the submitted base path is not a string', async () => {
    expect.hasAssertions();

    resetWizardNavigation();

    const router = await advanceSplitRouteToStep2(123);

    await waitFor(() => {
      expect(screen.getByTestId('step-2-content')).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(
        '/request-for-quote/abc-123/step-2',
      );
    });
  });
});
