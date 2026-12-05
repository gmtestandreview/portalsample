import preview from '../../../../.storybook/preview';
import { expect, within } from 'storybook/test';
import { Button, Alert } from 'react-bootstrap';
import { useState } from 'react';
import ErrorBoundary from './index';
import ErrorDisplay from './ErrorDisplay';
import { ai } from '../../instrumentation/AppInsightsService';

const WorkingComponent = () => (
  <Alert variant='success'>
    <strong>All good!</strong> This component rendered without errors.
  </Alert>
);

const ThrowingComponent = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error(
      'This component threw a render error to demonstrate the ErrorBoundary.',
    );
  }
  return (
    <Alert variant='info'>
      This component has not thrown yet. Click the button above to simulate an
      error.
    </Alert>
  );
};

const ResetableErrorBoundaryWrapper = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [key, setKey] = useState(0);
  return (
    <div>
      <Button
        variant='warning'
        className='mb-3'
        onClick={() => {
          setKey((k) => k + 1);
        }}
      >
        Reset ErrorBoundary
      </Button>
      <ErrorBoundary key={key} appInsights={ai.reactPlugin}>
        {children}
      </ErrorBoundary>
    </div>
  );
};

const meta = preview.meta({
  title: 'Components/ErrorBoundary',
  component: ErrorBoundary,
  parameters: { layout: 'padded' },
});

export const NoError = meta.story({
  render: () => (
    <ErrorBoundary appInsights={ai.reactPlugin}>
      <WorkingComponent />
    </ErrorBoundary>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('alert')).toHaveTextContent('All good!');
  },
});

export const CaughtError = meta.story({
  render: () => {
    const BrokenApp = () => {
      throw new Error('Simulated render error from a broken child component.');
    };
    return (
      <ErrorBoundary appInsights={ai.reactPlugin}>
        <BrokenApp />
      </ErrorBoundary>
    );
  },
});

export const RecoveredAfterReset = meta.story({
  render: () => {
    const ThrowController = () => {
      const [shouldThrow, setShouldThrow] = useState(false);
      return (
        <div>
          <Button
            variant='danger'
            className='mb-3 me-2'
            onClick={() => {
              setShouldThrow(true);
            }}
          >
            Simulate render error
          </Button>
          <ResetableErrorBoundaryWrapper>
            <ThrowingComponent shouldThrow={shouldThrow} />
          </ResetableErrorBoundaryWrapper>
        </div>
      );
    };
    return <ThrowController />;
  },
});

export const NestedBoundaries = meta.story({
  render: () => {
    const BrokenChild = () => {
      throw new Error('Inner component error');
    };
    return (
      <ErrorBoundary appInsights={ai.reactPlugin}>
        <Alert variant='success' className='mb-3'>
          <strong>Outer content</strong> — this renders fine because the inner
          boundary catches the error below.
        </Alert>
        <ErrorBoundary appInsights={ai.reactPlugin}>
          <BrokenChild />
        </ErrorBoundary>
      </ErrorBoundary>
    );
  },
});

export const UnknownStatusUsesServerErrorFallback = meta.story({
  render: () => <ErrorDisplay status={418} />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: /unexpected error has occurred/i }),
    ).toBeVisible();
  },
});
