import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { getUploadErrorDetails, useUploadState } from './useUploadState';

interface UploadStateProbeProps {
  attachController: boolean;
}

const UploadStateProbe = ({ attachController }: UploadStateProbeProps) => {
  const state = useUploadState();

  useEffect(() => {
    if (attachController) {
      state.abortRef.current = new AbortController();
    }
  }, [attachController, state.abortRef]);

  return (
    <section>
      <output aria-label='Upload status'>
        {state.uploading ? 'Uploading' : 'Idle'}
      </output>
      <output aria-label='Upload progress'>
        {state.progress ? 'Progress available' : 'No progress'}
      </output>
      <button
        type='button'
        onClick={() => {
          state.setUploading(true);
          state.setProgress(undefined);
          state.uploadIdRef.current = 'story-upload';
        }}
      >
        Start upload
      </button>
    </section>
  );
};

const UploadStateHarness = () => {
  const [visible, setVisible] = useState(true);
  const [attachController, setAttachController] = useState(false);

  return (
    <section>
      <button
        type='button'
        onClick={() => {
          setVisible(false);
        }}
      >
        Unmount upload state
      </button>
      <button
        type='button'
        onClick={() => {
          setAttachController(false);
          setVisible(true);
        }}
      >
        Mount without controller
      </button>
      <button
        type='button'
        onClick={() => {
          setAttachController(true);
          setVisible(true);
        }}
      >
        Mount with controller
      </button>
      {visible ? (
        <UploadStateProbe attachController={attachController} />
      ) : (
        <output>Upload state unmounted</output>
      )}
    </section>
  );
};

const assertErrorDetails = async () => {
  await expect(getUploadErrorDetails(null)).toEqual({
    status: undefined,
    message: 'Failed to commit documents.',
  });
  await expect(getUploadErrorDetails('failure').status).toBeUndefined();
  await expect(getUploadErrorDetails({}).status).toBeUndefined();
  await expect(getUploadErrorDetails({ status: '403' }).status).toBeUndefined();
  await expect(getUploadErrorDetails({ status: 403 })).toEqual({
    status: 403,
    message:
      'Upload blocked for security reasons. Please rename the file and try again. If the issue continues, contact support.',
  });
  await expect(getUploadErrorDetails({ status: 500 }).message).toBe(
    'A server error occurred. Please try again.',
  );
  await expect(getUploadErrorDetails({ status: 404 }).message).toBe(
    'Failed to commit documents.',
  );
  await expect(getUploadErrorDetails({ status: 0 }).message).toBe(
    'Failed to commit documents.',
  );
};

const meta = {
  component: UploadStateHarness,
  title: 'TA/useUploadState',
} satisfies Meta<typeof UploadStateHarness>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TracksUploadState: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await assertErrorDetails();
    await expect(canvas.getByLabelText('Upload status')).toHaveTextContent(
      'Idle',
    );

    await userEvent.click(canvas.getByRole('button', { name: 'Start upload' }));
    await expect(canvas.getByLabelText('Upload status')).toHaveTextContent(
      'Uploading',
    );
    await expect(canvas.getByLabelText('Upload progress')).toHaveTextContent(
      'No progress',
    );

    await userEvent.click(
      canvas.getByRole('button', { name: 'Unmount upload state' }),
    );
    await expect(
      canvas.getByText('Upload state unmounted'),
    ).toBeInTheDocument();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Mount with controller' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Unmount upload state' }),
    );
    await expect(
      canvas.getByText('Upload state unmounted'),
    ).toBeInTheDocument();
  },
};
