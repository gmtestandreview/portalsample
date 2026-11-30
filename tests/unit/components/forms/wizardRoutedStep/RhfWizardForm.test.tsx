import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FormStepStatus } from '@/api/web-api-client';
import RhfTextInput from '@/components/Inputs/RhfTextInput';
import RhfWizardForm from '@/components/forms/WizardForm/RhfWizardForm';
import WizardStep from '@/components/forms/WizardForm/WizardStep';
import type { WizardStepProps } from '@/components/forms/WizardForm/types';
import { RouterProvider, createMemoryRouter } from 'react-router';

interface Values {
  name: string;
}

type Save = NonNullable<WizardStepProps<Values>['onSaveAndNext']>;

const createStep = (
  location: string,
  title: string,
  onSaveAndNext: Save,
  onSaveAndExit?: Save,
): WizardStepProps<Values> => ({
  title,
  location,
  initialValues: { name: '' },
  // The first step is complete so the second can be opened directly.
  stepStatuses: [
    { status: FormStepStatus.Completed },
    { status: FormStepStatus.NotStarted },
  ],
  loadStepValues: () => ({ stepValues: { name: `Loaded ${title}` } }),
  onSaveAndNext,
  ...(onSaveAndExit === undefined ? {} : { onSaveAndExit }),
  bannerTitle: 'Banner',
});

const renderWizard = (
  onFirst: Save,
  onSecond: Save,
  onExit?: Save,
  initialPath = '/flow/1/one',
) => {
  const router = createMemoryRouter(
    [
      {
        path: '/flow/:id',
        children: [
          {
            path: '*',
            element: (
              <RhfWizardForm
                locationOnCompletion='/done'
                canSaveDraft
                lastStepNextButtonTitle='Submit'
                nextButtonTitle='Save and next'
                previousButtonTitle='Back'
              >
                <WizardStep {...createStep('/one', 'First', onFirst, onExit)}>
                  <RhfTextInput name='name' label='Name' />
                </WizardStep>
                <WizardStep {...createStep('/two', 'Second', onSecond)}>
                  <RhfTextInput name='name' label='Name' />
                </WizardStep>
              </RhfWizardForm>
            ),
          },
        ],
      },
      { path: '/done', element: <h1>Done page</h1> },
    ],
    { initialEntries: [initialPath] },
  );
  render(<RouterProvider router={router} />);

  return { currentPath: () => router.state.location.pathname };
};

type ErrorRedirect = NonNullable<
  WizardStepProps<Values>['getRedirectionLocationOnError']
>;

const renderRedirectWizard = (callbacks: {
  form?: ErrorRedirect;
  step?: ErrorRedirect;
}) => {
  const failure = Object.assign(new Error('Save failed'), { status: 500 });
  const onSaveAndNext = vi.fn<Save>().mockRejectedValue(failure);
  const router = createMemoryRouter(
    [
      {
        path: '/flow/:id',
        children: [
          {
            path: '*',
            element: (
              <RhfWizardForm
                locationOnCompletion='/done'
                {...(callbacks.form === undefined
                  ? {}
                  : { getRedirectionLocationOnError: callbacks.form })}
              >
                <WizardStep
                  {...createStep('/one', 'First', onSaveAndNext)}
                  {...(callbacks.step === undefined
                    ? {}
                    : { getRedirectionLocationOnError: callbacks.step })}
                >
                  <RhfTextInput name='name' label='Name' />
                </WizardStep>
              </RhfWizardForm>
            ),
          },
        ],
      },
      { path: '/form-error', element: <p>Form redirect reached</p> },
      { path: '/step-error', element: <p>Step redirect reached</p> },
    ],
    { initialEntries: ['/flow/1/one'] },
  );

  render(<RouterProvider router={router} />);
  return { onSaveAndNext };
};

describe(RhfWizardForm, () => {
  it('saves a step, moves to the next step and completes after the last', async () => {
    expect.hasAssertions();

    const onFirst = vi.fn<Save>().mockResolvedValue(undefined);
    const onSecond = vi.fn<Save>().mockResolvedValue(undefined);
    const { currentPath } = renderWizard(onFirst, onSecond);

    await screen.findByDisplayValue('Loaded First');
    await userEvent.click(
      screen.getByRole('button', { name: 'Save and next' }),
    );

    await expect(
      screen.findByDisplayValue('Loaded Second'),
    ).resolves.toBeInTheDocument();
    expect(onFirst).toHaveBeenCalledWith(
      { name: 'Loaded First' },
      expect.any(Boolean),
      expect.any(AbortSignal),
    );

    await waitFor(() => {
      expect(currentPath()).toBe('/flow/1/two');
    });

    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await expect(
      screen.findByRole('heading', { name: 'Done page' }),
    ).resolves.toBeInTheDocument();
    expect(onSecond).toHaveBeenCalledTimes(1);
  });

  it('goes back to the previous step', async () => {
    expect.hasAssertions();

    const { currentPath } = renderWizard(
      vi.fn<Save>().mockResolvedValue(undefined),
      vi.fn<Save>().mockResolvedValue(undefined),
      undefined,
      '/flow/1/two',
    );

    await screen.findByDisplayValue('Loaded Second');
    await userEvent.click(screen.getByRole('link', { name: /Back/ }));

    await waitFor(() => {
      expect(currentPath()).toBe('/flow/1/one');
    });
  });

  it('redirects an unknown path to the last step', async () => {
    expect.hasAssertions();

    const { currentPath } = renderWizard(
      vi.fn<Save>().mockResolvedValue(undefined),
      vi.fn<Save>().mockResolvedValue(undefined),
      undefined,
      '/flow/1/unknown',
    );

    await expect(
      screen.findByDisplayValue('Loaded Second'),
    ).resolves.toBeInTheDocument();

    await waitFor(() => {
      expect(currentPath()).toBe('/flow/1/two');
    });
  });

  it('accepts wizard steps grouped in nested fragments', async () => {
    expect.hasAssertions();

    const onFirst = vi.fn<Save>().mockResolvedValue(undefined);
    const onSecond = vi.fn<Save>().mockResolvedValue(undefined);
    const router = createMemoryRouter(
      [
        {
          path: '/flow/:id',
          children: [
            {
              path: '*',
              element: (
                <RhfWizardForm locationOnCompletion='/done'>
                  <>
                    <>
                      <WizardStep {...createStep('/one', 'First', onFirst)}>
                        <div data-testid='first-step'>First step</div>
                      </WizardStep>
                    </>
                    <>
                      <WizardStep {...createStep('/two', 'Second', onSecond)}>
                        <div data-testid='second-step'>Second step</div>
                      </WizardStep>
                    </>
                  </>
                </RhfWizardForm>
              ),
            },
          ],
        },
      ],
      { initialEntries: ['/flow/1/one'] },
    );
    render(<RouterProvider router={router} />);

    await expect(
      screen.findByTestId('first-step'),
    ).resolves.toBeInTheDocument();
    expect(screen.queryByTestId('second-step')).not.toBeInTheDocument();

    await userEvent.click(
      screen.getByRole('button', { name: 'Save and next' }),
    );

    await expect(
      screen.findByTestId('second-step'),
    ).resolves.toBeInTheDocument();
    expect(screen.queryByTestId('first-step')).not.toBeInTheDocument();
  });

  it('renders no routes for an empty fragment', () => {
    expect.hasAssertions();

    const router = createMemoryRouter(
      [
        {
          path: '*',
          element: (
            <RhfWizardForm locationOnCompletion='/done'>
              <></>
            </RhfWizardForm>
          ),
        },
      ],
      { initialEntries: ['/'] },
    );
    const { container } = render(<RouterProvider router={router} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('uses a form-level error redirect when the step has none', async () => {
    expect.hasAssertions();

    const formRedirect = vi.fn<ErrorRedirect>(() => '/form-error');
    const { onSaveAndNext } = renderRedirectWizard({ form: formRedirect });

    await screen.findByDisplayValue('Loaded First');
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await expect(
      screen.findByText('Form redirect reached'),
    ).resolves.toBeInTheDocument();
    expect(onSaveAndNext).toHaveBeenCalledTimes(1);
    expect(formRedirect).toHaveBeenCalledWith(500, expect.any(Number));
  });

  it('lets the step-level error redirect override the form-level redirect', async () => {
    expect.hasAssertions();

    const formRedirect = vi.fn<ErrorRedirect>(() => '/form-error');
    const stepRedirect = vi.fn<ErrorRedirect>(() => '/step-error');
    renderRedirectWizard({ form: formRedirect, step: stepRedirect });

    await screen.findByDisplayValue('Loaded First');
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));

    await expect(
      screen.findByText('Step redirect reached'),
    ).resolves.toBeInTheDocument();
    expect(stepRedirect).toHaveBeenCalledWith(500, expect.any(Number));
    expect(formRedirect).not.toHaveBeenCalled();
  });

  it('rejects a child that is not a wizard step', async () => {
    expect.hasAssertions();

    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
    const router = createMemoryRouter(
      [
        {
          path: '*',
          element: (
            <RhfWizardForm locationOnCompletion='/done'>
              {'text' as unknown as React.ReactElement}
            </RhfWizardForm>
          ),
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);

    try {
      await expect(
        screen.findByText(
          'RhfWizardForm only accepts children of type WizardStep',
        ),
      ).resolves.toBeInTheDocument();
    } finally {
      consoleError.mockRestore();
    }
  });

  it('rejects a React element that is not a wizard step', async () => {
    expect.hasAssertions();

    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
    const router = createMemoryRouter(
      [
        {
          path: '*',
          element: (
            <RhfWizardForm locationOnCompletion='/done'>
              <div>Not a wizard step</div>
            </RhfWizardForm>
          ),
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);

    try {
      await expect(
        screen.findByText(
          'RhfWizardForm only accepts children of type WizardStep',
        ),
      ).resolves.toBeInTheDocument();
    } finally {
      consoleError.mockRestore();
    }
  });

  it('renders no routes when there are no children', () => {
    expect.hasAssertions();

    const router = createMemoryRouter(
      [
        {
          path: '*',
          element: (
            <RhfWizardForm locationOnCompletion='/done'>
              {null as unknown as React.ReactElement}
            </RhfWizardForm>
          ),
        },
      ],
      { initialEntries: ['/'] },
    );
    const { container } = render(<RouterProvider router={router} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('rejects an empty entry nested inside the children', async () => {
    expect.hasAssertions();

    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
    const router = createMemoryRouter(
      [
        {
          path: '*',
          element: (
            <RhfWizardForm locationOnCompletion='/done'>
              {[null] as unknown as React.ReactElement}
            </RhfWizardForm>
          ),
        },
      ],
      { initialEntries: ['/'] },
    );
    render(<RouterProvider router={router} />);

    await expect(
      screen.findByText(
        'RhfWizardForm only accepts children of type WizardStep',
      ),
    ).resolves.toBeInTheDocument();

    consoleError.mockRestore();
  });
});
