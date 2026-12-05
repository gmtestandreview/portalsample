import { useState } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import type { ProgressClient, UploadProgress } from '../../api/web-api-client';
import { pollUploadProgress } from './pollUploadProgress';

interface PollHarnessProps {
  client: ProgressClient;
  signal: AbortSignal;
}

const getStatusMessage = (
  finished: boolean,
  progress: UploadProgress | undefined,
) => {
  if (finished) return `Upload finished at ${progress?.percent ?? 0}%`;
  if (progress === undefined) return 'Upload polling is idle';
  return `Upload progress ${progress.percent ?? 0}%`;
};

const PollHarness = ({ client, signal }: PollHarnessProps) => {
  const [progress, setProgress] = useState<UploadProgress>();
  const [finished, setFinished] = useState(false);
  const status = getStatusMessage(finished, progress);

  return (
    <section>
      <button
        type='button'
        onClick={() => {
          void pollUploadProgress({
            client,
            uploadId: 'upload-1',
            signal,
            onProgress: (data) => {
              setProgress(data);
            },
            onFinished: () => {
              setFinished(true);
            },
          });
        }}
      >
        Start upload polling
      </button>
      <output>{status}</output>
    </section>
  );
};

const meta = preview.meta({ component: PollHarness });

const createClient = (progress: UploadProgress[]) => {
  let requestCount = 0;
  let deletedUploadId: string | undefined;

  return {
    client: {
      getProgress: () => {
        const nextProgress = progress.shift();
        requestCount += 1;
        return Promise.resolve(
          nextProgress ?? { status: 'InProgress', percent: 0 },
        );
      },
      deleteProgressStatistics: (uploadId: string) => {
        deletedUploadId = uploadId;
        return Promise.resolve(true);
      },
    } as unknown as ProgressClient,
    requestCount: () => requestCount,
    deletedUploadId: () => deletedUploadId,
  };
};

const completedClient = createClient([{ status: 'Completed', percent: 100 }]);

export const CompletesUpload = meta.story({
  render: () => (
    <PollHarness
      client={completedClient.client}
      signal={new AbortController().signal}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Start upload polling' }),
    );

    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Upload finished at 100%',
    );
    await expect(completedClient.deletedUploadId()).toBe('upload-1');
  },
});

const retryClient = createClient([
  { status: 'InProgress', percent: 50 },
  { status: 'CompletedWithErrors', percent: 100 },
]);

export const ContinuesUntilUploadFinishes = meta.story({
  render: () => (
    <PollHarness
      client={retryClient.client}
      signal={new AbortController().signal}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Start upload polling' }),
    );

    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Upload finished at 100%',
    );
    await expect(retryClient.requestCount()).toBe(2);
  },
});

const untouchedClient = createClient([]);
const alreadyAbortedController = new AbortController();
alreadyAbortedController.abort();

export const DoesNotPollWhenAlreadyAborted = meta.story({
  render: () => (
    <PollHarness
      client={untouchedClient.client}
      signal={alreadyAbortedController.signal}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Start upload polling' }),
    );

    await expect(untouchedClient.requestCount()).toBe(0);
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Upload polling is idle',
    );
  },
});

const abortDuringRequestController = new AbortController();
let abortedRequestCount = 0;
const abortDuringRequestClient = {
  getProgress: () => {
    abortedRequestCount += 1;
    abortDuringRequestController.abort();
    return Promise.reject(new Error('Request aborted'));
  },
  deleteProgressStatistics: () => Promise.resolve(true),
} as unknown as ProgressClient;

export const StopsWhenRequestIsAborted = meta.story({
  render: () => (
    <PollHarness
      client={abortDuringRequestClient}
      signal={abortDuringRequestController.signal}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Start upload polling' }),
    );

    await expect(abortedRequestCount).toBe(1);
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Upload polling is idle',
    );
  },
});

const transientFailureCalls = { count: 0 };
const failedCleanup = fn(() =>
  Promise.reject(new Error('cleanup unavailable')),
);
const retriesAfterTransientFailureClient = {
  getProgress: () => {
    transientFailureCalls.count += 1;
    if (transientFailureCalls.count === 1) {
      return Promise.reject(new Error('Progress request failed'));
    }
    return Promise.resolve({ status: 'Completed', percent: 80 });
  },
  deleteProgressStatistics: failedCleanup,
} as unknown as ProgressClient;

export const RetriesTransientFailureAndLogsCleanupFailure = meta.story({
  beforeEach: () => {
    transientFailureCalls.count = 0;
    failedCleanup.mockClear();
  },
  render: () => (
    <PollHarness
      client={retriesAfterTransientFailureClient}
      signal={new AbortController().signal}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Start upload polling' }),
    );

    await waitFor(
      () =>
        expect(canvas.getByRole('status')).toHaveTextContent(
          'Upload finished at 80%',
        ),
      { timeout: 5000 },
    );
    await expect(transientFailureCalls.count).toBe(2);
    await expect(failedCleanup).toHaveBeenCalledWith('upload-1');
  },
});

const errorCleanup = fn(() => Promise.reject(new Error('cleanup failed')));
const errorCleanupClient = {
  getProgress: () => Promise.resolve({ status: 'Completed', percent: 100 }),
  deleteProgressStatistics: errorCleanup,
} as unknown as ProgressClient;

export const LogsErrorCleanupFailure = meta.story({
  beforeEach: () => errorCleanup.mockClear(),
  render: () => (
    <PollHarness
      client={errorCleanupClient}
      signal={new AbortController().signal}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Start upload polling' }),
    );
    await waitFor(() =>
      expect(canvas.getByRole('status')).toHaveTextContent(
        'Upload finished at 100%',
      ),
    );
    await expect(errorCleanup).toHaveBeenCalledWith('upload-1');
  },
});
