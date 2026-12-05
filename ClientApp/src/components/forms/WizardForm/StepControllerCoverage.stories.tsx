import preview from '../../../../../.storybook/preview';
import { expect, fn, within } from 'storybook/test';
import { useState } from 'react';
import { useLocation } from 'react-router';
import {
  handleGoneError,
  getTargetOrganisationValues,
  resolveView,
  useWizardStepController,
} from './useWizardStepController';
import WizardStep from './WizardStep';
import type {
  WizardStepControllerOptions,
  WizardStepElement,
} from './wizardStepContracts';
import type { FormValues } from '../types';
import { FormStepStatus } from '../../../api/web-api-client';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import { ErrorType } from './types';
import { resolveErrorState } from './errorState';
import { isWafError } from '../../../types/wafError';
import {
  AccountDispatchContext,
  AccountStateContext,
} from '../../../authentication/accountContexts';
import { useAccountState } from '../../../authentication/hooks';

interface Values extends FormValues {
  name: string;
}

type Options = WizardStepControllerOptions<Values>;
const getInitialValues = (): Values => ({ name: 'Initial' });

interface ProbeProps {
  options: Options;
}

const stepStatuses = [
  { status: FormStepStatus.NotStarted },
  { status: FormStepStatus.NotStarted },
];

const wizardSteps: readonly WizardStepElement[] = [
  <WizardStep
    key='first'
    title='First step'
    location='/step-1'
    initialValues={getInitialValues()}
    stepStatuses={stepStatuses}
    loadStepValues={() => ({ stepValues: { name: 'Loaded' } })}
  />,
  <WizardStep
    key='second'
    title='Second step'
    location='/step-2'
    initialValues={getInitialValues()}
    stepStatuses={stepStatuses}
    loadStepValues={() => ({ stepValues: { name: 'Loaded' } })}
  />,
];

const baseOptions = (overrides: Partial<Options> = {}): Options => ({
  stepStatuses: [
    { status: FormStepStatus.NotStarted },
    { status: FormStepStatus.NotStarted },
  ],
  loadStepValues: () => ({ stepValues: { name: 'Loaded' } }),
  url: '/wizard',
  currentStepIndex: 0,
  allSteps: wizardSteps,
  locationOnCompletion: '/complete',
  ...overrides,
});

const onSaveAndExit = fn(() => undefined);
const onSaveAndNext = fn(() => Promise.resolve({ baseUrl: '/v2' }));
const onSaveWithInvalidBaseUrl = fn(() => Promise.resolve({ baseUrl: 42 }));
const onSaveWithoutResult = fn(() => Promise.resolve(undefined));
const onDiscard = fn();
const onCancel = fn();
const setTargetOrganisation = fn<(abn: string, name: string) => void>();
const locationReplace = fn<(path: string) => void>();
const notFoundError = Object.assign(new Error('Not found'), { status: 404 });
const serverError = Object.assign(new Error('Server error'), { status: 500 });
const conflictError = Object.assign(new Error('Concurrent update'), {
  status: 409,
});
const noThirdPartyAccessError = Object.assign(new Error('Forbidden'), {
  status: 403,
  title: 'No third-party access',
});

const ControllerProbe = ({ options }: ProbeProps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(
    options.currentStepIndex,
  );
  const activeOptions = { ...options, currentStepIndex };
  const controller = useWizardStepController(activeOptions, {
    name: 'Initial',
  });
  const accountState = useAccountState();
  const location = useLocation();
  return (
    <section>
      <output data-testid='loading'>{String(controller.isLoading)}</output>
      <output data-testid='error'>{controller.errorState.kind}</output>
      <output data-testid='view'>
        {controller.view.kind === 'navigate'
          ? `${controller.view.kind}:${controller.view.to}`
          : controller.view.kind}
      </output>
      <output data-testid='loaded-name'>{controller.stepValues.name}</output>
      <output data-testid='location'>{location.pathname}</output>
      <output data-testid='step-index'>{currentStepIndex}</output>
      <output data-testid='status'>
        {String(options.stepStatuses.at(0)?.status)}
      </output>
      <output data-testid='account-context'>
        {accountState?.details ? 'present' : 'missing'}
      </output>
      <button
        type='button'
        onClick={() => void controller.submitStep({ name: 'Changed' })}
      >
        Submit step
      </button>
      <button
        type='button'
        onClick={() => void controller.submitStep(controller.stepValues)}
      >
        Submit unchanged values
      </button>
      <button
        type='button'
        onClick={() => void controller.saveAndExitStep({ name: 'Changed' })}
      >
        Save and exit step
      </button>
      <button type='button' onClick={controller.cancel}>
        Cancel step
      </button>
      <button
        type='button'
        onClick={() => {
          setCurrentStepIndex((stepIndex) => stepIndex + 1);
        }}
      >
        Advance controller step
      </button>
    </section>
  );
};

const meta = preview.meta({
  title: 'Forms/Wizard step controller coverage',
  tags: ['!autodocs'],
  component: ControllerProbe,
  decorators: [withPortalProviders],
});

export const LoadErrorViews = meta.story({
  render: () => (
    <ControllerProbe
      options={baseOptions({
        loadStepValues: () => Promise.reject(notFoundError),
      })}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await expect(canvas.getByTestId('error')).toHaveTextContent('notFound');
    await expect(canvas.getByTestId('view')).toHaveTextContent(
      'navigate:/not-found',
    );
  },
});

export const LoadRedirectsAndAborts = meta.story({
  render: () => (
    <ControllerProbe
      options={baseOptions({
        loadStepValues: () => Promise.reject(serverError),
        getRedirectionLocationOnError: (status, type) =>
          status === 500 && type === ErrorType.Load ? '/retry' : undefined,
      })}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('error')).toHaveTextContent(
      'redirect',
    );
    await expect(canvas.getByTestId('view')).toHaveTextContent(
      'navigate:/retry',
    );
  },
});

export const AbortedLoadKeepsTheForm = meta.story({
  render: () => (
    <ControllerProbe
      options={baseOptions({
        loadStepValues: () =>
          Promise.reject(new DOMException('Aborted', 'AbortError')),
      })}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await expect(canvas.getByTestId('error')).toHaveTextContent('none');
    await expect(canvas.getByTestId('view')).toHaveTextContent('form');
  },
});

export const UnknownLoadErrorsUseTheServerErrorRoute = meta.story({
  render: () => (
    <ControllerProbe
      options={baseOptions({
        loadStepValues: () => Promise.reject(serverError),
      })}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('error')).toHaveTextContent(
      'loading',
    );
    await expect(canvas.getByTestId('view')).toHaveTextContent(
      'navigate:/server-error',
    );
  },
});

export const SubmitSavesAndNavigatesToNextStep = meta.story({
  beforeEach: () => {
    onSaveAndNext.mockClear();
  },
  render: () => (
    <ControllerProbe
      options={baseOptions({
        onSaveAndNext,
        stepStatuses: [
          { status: FormStepStatus.NotStarted },
          { status: FormStepStatus.NotStarted },
        ],
      })}
    />
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Submit step' }));
    await expect(onSaveAndNext).toHaveBeenCalledWith(
      { name: 'Changed' },
      true,
      expect.any(AbortSignal),
    );
    await expect(canvas.getByTestId('status')).toHaveTextContent(
      FormStepStatus.Completed,
    );
    await expect(canvas.getByTestId('location')).toHaveTextContent(
      '/v2/step-2',
    );
  },
});

export const MissingSubmitResultUsesConfiguredBaseUrl = meta.story({
  beforeEach: () => {
    onSaveWithoutResult.mockClear();
  },
  render: () => (
    <ControllerProbe
      options={baseOptions({ onSaveAndNext: onSaveWithoutResult })}
    />
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Submit step' }));
    await expect(onSaveWithoutResult).toHaveBeenCalledOnce();
    await expect(canvas.getByTestId('location')).toHaveTextContent(
      '/wizard/step-2',
    );
  },
});

export const InvalidSubmitBaseUrlUsesWizardUrl = meta.story({
  beforeEach: () => {
    onSaveWithInvalidBaseUrl.mockClear();
  },
  render: () => (
    <ControllerProbe
      options={baseOptions({ onSaveAndNext: onSaveWithInvalidBaseUrl })}
    />
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Submit step' }));
    await expect(onSaveWithInvalidBaseUrl).toHaveBeenCalledOnce();
    await expect(canvas.getByTestId('location')).toHaveTextContent(
      '/wizard/step-2',
    );
  },
});

export const SubmitConflictReloadsSavedValues = meta.story({
  beforeEach: () => {
    onSaveAndNext.mockReset();
    onSaveAndNext.mockRejectedValue(conflictError);
  },
  render: () => {
    const loadStepValues = fn(() => ({ stepValues: { name: 'Reloaded' } }));
    return (
      <ControllerProbe
        options={baseOptions({ onSaveAndNext, loadStepValues })}
      />
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Submit step' }));
    await expect(await canvas.findByTestId('error')).toHaveTextContent(
      'concurrency',
    );
    await expect(canvas.getByTestId('loaded-name')).toHaveTextContent(
      'Reloaded',
    );
  },
});

export const SubmitFailureStates = meta.story({
  parameters: {
    portal: { accountDispatch: { setTargetOrganisation } },
  },
  beforeEach: () => {
    onSaveAndNext.mockReset();
    onSaveAndNext.mockRejectedValue(noThirdPartyAccessError);
    setTargetOrganisation.mockClear();
  },
  render: () => <ControllerProbe options={baseOptions({ onSaveAndNext })} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Submit step' }));
    await expect(await canvas.findByTestId('error')).toHaveTextContent(
      'noThirdPartyAccess',
    );
    await expect(canvas.getByTestId('view')).toHaveTextContent(
      'navigate:/dashboard',
    );
    await expect(setTargetOrganisation).toHaveBeenCalledWith(
      '00000000000',
      'Storybook Organisation',
    );
  },
});

export const SubmitForbiddenWithoutAccountContext = meta.story({
  beforeEach: () => {
    onSaveAndNext.mockReset();
    onSaveAndNext.mockRejectedValue(noThirdPartyAccessError);
    setTargetOrganisation.mockClear();
  },
  render: () => (
    <AccountStateContext value={null}>
      <AccountDispatchContext value={null}>
        <ControllerProbe options={baseOptions({ onSaveAndNext })} />
      </AccountDispatchContext>
    </AccountStateContext>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByTestId('account-context'),
    ).toHaveTextContent('missing');
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Submit step' }));
    await expect(await canvas.findByTestId('error')).toHaveTextContent(
      'noThirdPartyAccess',
    );
    await expect(setTargetOrganisation).not.toHaveBeenCalled();
    await expect(getTargetOrganisationValues(null)).toEqual(['', '']);
  },
});

export const LastStepCompletesAndUsesFallbackUrls = meta.story({
  beforeEach: () => onSaveAndNext.mockClear(),
  render: () => (
    <ControllerProbe
      options={baseOptions({
        onSaveAndNext: fn(() => Promise.resolve({ baseUrl: 42 })),
        allSteps: wizardSteps.slice(0, 1),
        stepStatuses: [{ status: FormStepStatus.NotStarted }],
      })}
    />
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Submit step' }));
    await expect(canvas.getByTestId('location')).toHaveTextContent('/complete');
    await expect(canvas.getByTestId('status')).toHaveTextContent(
      FormStepStatus.Completed,
    );
  },
});

export const UnchangedSubmissionHandlesMissingStatus = meta.story({
  beforeEach: () => {
    onSaveAndNext.mockClear();
  },
  render: () => (
    <ControllerProbe
      options={baseOptions({
        onSaveAndNext,
        allSteps: wizardSteps.slice(0, 1),
        stepStatuses: [],
      })}
    />
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Submit unchanged values' }),
    );
    await expect(onSaveAndNext).toHaveBeenCalledWith(
      { name: 'Loaded' },
      false,
      expect.any(AbortSignal),
    );
    await expect(canvas.getByTestId('location')).toHaveTextContent('/complete');
  },
});

export const SaveWithoutHandlerUsesDefaultExit = meta.story({
  render: () => <ControllerProbe options={baseOptions()} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit step' }),
    );
    await expect(canvas.getByTestId('location')).toHaveTextContent('/');
    await userEvent.click(canvas.getByRole('button', { name: 'Submit step' }));
    await expect(canvas.getByTestId('location')).toHaveTextContent('/');
  },
});

export const GuardRedirectsToFirstIncompleteStep = meta.story({
  render: () => (
    <ControllerProbe
      options={baseOptions({
        currentStepIndex: 1,
        stepStatuses: [
          { status: FormStepStatus.NotStarted },
          { status: FormStepStatus.Completed },
        ],
      })}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('view')).toHaveTextContent(
      'navigate:/wizard/step-1',
    );
  },
});

export const GuardAllowsCompletedPreviousSteps = meta.story({
  render: () => (
    <ControllerProbe
      options={baseOptions({
        currentStepIndex: 1,
        stepStatuses: [
          { status: FormStepStatus.Completed },
          { status: FormStepStatus.Completed },
        ],
      })}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('view')).toHaveTextContent('form');
  },
});

export const CancelUsesDiscardLocationWithoutCallbacks = meta.story({
  render: () => (
    <ControllerProbe
      options={baseOptions({ discard: { locationOnDiscard: '/discarded' } })}
    />
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel step' }));
    await expect(canvas.getByTestId('location')).toHaveTextContent(
      '/discarded',
    );
  },
});

export const ExternalDiscardUsesConfiguredRedirect = meta.story({
  beforeEach: () => {
    locationReplace.mockClear();
  },
  render: () => (
    <ControllerProbe
      options={baseOptions({
        discard: { locationOnDiscard: 'https://external.example/path' },
        browserLocation: { replace: locationReplace },
        externalRedirectUrl: 'https://portal.measurement.gov.au',
      })}
    />
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel step' }));

    await expect(canvas.getByTestId('location')).toHaveTextContent('/');
    await expect(locationReplace).toHaveBeenCalledWith(
      'https://portal.measurement.gov.au',
    );
  },
});

export const GoneErrorRedirectsAndShowsBlankView = meta.story({
  render: () => <p>Wizard access has expired.</p>,
  play: async ({ canvas }) => {
    locationReplace.mockClear();
    handleGoneError('gone', { replace: locationReplace });
    const view = resolveView({
      errorState: { kind: 'gone' },
      isLoading: false,
      currentStepIndex: 0,
      stepStatuses,
      allSteps: wizardSteps,
      url: '/wizard',
    });

    await expect(canvas.getByText('Wizard access has expired.')).toBeVisible();
    await expect(locationReplace).toHaveBeenCalledWith('/sign-out');
    await expect(view).toEqual({ kind: 'blank' });
  },
});

export const OtherControllerErrorsDoNotSignOut = meta.story({
  render: () => <p>Wizard access is still available.</p>,
  play: async ({ canvas }) => {
    locationReplace.mockClear();
    handleGoneError('none', { replace: locationReplace });

    await expect(
      canvas.getByText('Wizard access is still available.'),
    ).toBeVisible();
    await expect(locationReplace).not.toHaveBeenCalled();
  },
});

export const ChangingStepsResetsTheError = meta.story({
  render: () => <ControllerProbe options={baseOptions()} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Advance controller step' }),
    );
    await expect(canvas.getByTestId('step-index')).toHaveTextContent('1');
    await expect(canvas.getByTestId('error')).toHaveTextContent('none');
  },
});

export const SaveAndCancelCallbacks = meta.story({
  beforeEach: () => {
    onSaveAndExit.mockReset();
    onSaveAndExit.mockImplementation(() => undefined);
    onDiscard.mockClear();
    onCancel.mockClear();
  },
  render: () => (
    <ControllerProbe
      options={baseOptions({
        onSaveAndExit,
        discard: { onDiscard, onCancel, locationOnCancel: '/cancelled' },
      })}
    />
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit step' }),
    );
    await expect(onSaveAndExit).toHaveBeenCalledWith(
      { name: 'Changed' },
      true,
      expect.any(AbortSignal),
    );
    await expect(canvas.getByTestId('location')).toHaveTextContent('/');
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel step' }));
    await expect(onDiscard).toHaveBeenCalledOnce();
    await expect(onCancel).toHaveBeenCalledOnce();
    await expect(canvas.getByTestId('location')).toHaveTextContent(
      '/cancelled',
    );
  },
});

export const SaveFailureKeepsControllerError = meta.story({
  beforeEach: () => {
    onSaveAndExit.mockReset();
    onSaveAndExit.mockRejectedValue(serverError);
  },
  render: () => <ControllerProbe options={baseOptions({ onSaveAndExit })} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByTestId('loading')).toHaveTextContent(
      'false',
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save and exit step' }),
    );
    await expect(await canvas.findByTestId('error')).toHaveTextContent(
      'serverError',
    );
  },
});

export const ErrorClassificationBranches = meta.story({
  render: () => (
    <output>Error classification branches are checked in play.</output>
  ),
  play: async () => {
    const wafError = Object.assign(new Error('Forbidden'), {
      status: 403,
      headers: { server: 'Microsoft-Azure-Application-Gateway/v1' },
    });
    const forbiddenError = Object.assign(new Error('Forbidden'), {
      status: 403,
    });

    await expect(
      resolveErrorState({ status: 500 }, () => '/retry', ErrorType.Load),
    ).toEqual({ kind: 'redirect', location: '/retry' });
    await expect(
      resolveErrorState({ status: 500 }, () => undefined, ErrorType.Load),
    ).toEqual({ kind: 'loading' });
    await expect(
      resolveErrorState({ status: 404 }, undefined, ErrorType.Load),
    ).toEqual({ kind: 'notFound' });
    await expect(
      resolveErrorState({ status: 401 }, undefined, ErrorType.Update),
    ).toEqual({ kind: 'gone' });
    await expect(
      resolveErrorState({ status: 410 }, undefined, ErrorType.Update),
    ).toEqual({ kind: 'gone' });
    await expect(
      resolveErrorState(
        { status: 403, title: 'No third-party access to this application' },
        undefined,
        ErrorType.Update,
      ),
    ).toEqual({ kind: 'noThirdPartyAccess' });
    await expect(
      resolveErrorState(wafError, undefined, ErrorType.Update),
    ).toEqual({ kind: 'wafViolation', details: wafError });
    await expect(
      resolveErrorState(forbiddenError, undefined, ErrorType.Update),
    ).toEqual({ kind: 'serverError', details: forbiddenError });
    await expect(
      resolveErrorState({ status: 409 }, undefined, ErrorType.Update),
    ).toEqual({ kind: 'concurrency', details: { status: 409 } });
    await expect(
      resolveErrorState(
        new DOMException('Aborted', 'AbortError'),
        undefined,
        ErrorType.Load,
      ),
    ).toEqual({ kind: 'none' });
    await expect(
      resolveErrorState(new Error('Unknown'), undefined, ErrorType.Update),
    ).toEqual({ kind: 'serverError', details: new Error('Unknown') });

    await expect(isWafError(null)).toBe(false);
    await expect(isWafError({})).toBe(false);
    await expect(isWafError({ headers: null })).toBe(false);
    await expect(isWafError({ headers: { server: 42 } })).toBe(false);
    await expect(isWafError({ headers: { server: 'nginx' } })).toBe(false);
    await expect(isWafError(wafError)).toBe(true);
  },
});
