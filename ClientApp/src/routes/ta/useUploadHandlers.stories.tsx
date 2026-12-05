import { useState } from 'react';
import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import {
  ProgressClient,
  RequestForPatternApprovalClient,
} from '../../api/web-api-client';
import { useUploadHandlers } from './useUploadState';

const ACCOUNT: AccountInfo = {
  homeAccountId: 'story-home-account',
  environment: 'login.microsoftonline.com',
  tenantId: 'story-tenant',
  username: 'story@example.com',
  localAccountId: 'story-local-account',
};

const instance = {
  acquireTokenSilent: () => Promise.resolve({ accessToken: 'story-token' }),
} as unknown as IPublicClientApplication;

let uploadResponse: unknown = {};
let progressUploadId = '';
let cancelFails = false;

const overrideMethod = (target: object, name: string, value: () => unknown) => {
  const original = Object.getOwnPropertyDescriptor(target, name);
  Object.defineProperty(target, name, {
    configurable: true,
    writable: true,
    value,
  });
  return () => {
    if (original) {
      Object.defineProperty(target, name, original);
    } else {
      Reflect.deleteProperty(target, name);
    }
  };
};

const UploadHandlersHarness = () => {
  const [message, setMessage] = useState('Ready');
  const [errorMessage, setErrorMessage] = useState('No errors');
  const [uploadedCount, setUploadedCount] = useState(0);
  const handlers = useUploadHandlers({
    accounts: [ACCOUNT],
    instance,
    id: 'story-approval',
    onUploadError: () => {
      setMessage('Upload error handled');
    },
    mapUploadedDocument: (attachment) => ({
      ...attachment,
      attachmentName: `mapped-${attachment.attachmentName ?? 'document'}`,
    }),
    onAttachmentsUploaded: (attachments) => {
      setUploadedCount(attachments.length);
    },
  });
  const handlersWithoutCallbacks = useUploadHandlers({
    accounts: [ACCOUNT],
    instance,
    id: 'story-approval',
    fallbackUploadId: 'fallback-upload',
    onUploadError: () => {
      setErrorMessage('Fallback upload error handled');
    },
  });

  const uploadDocuments = async () => {
    const attachments = await handlers.onUploadAttachments('story-token', []);
    setMessage(`Uploaded ${attachments[0]?.attachmentName ?? 'no documents'}`);
  };
  const uploadWithoutForm = async () => {
    const attachments = await handlersWithoutCallbacks.onUploadAttachments(
      'story-token',
      [],
    );
    setMessage(`Fallback upload ${attachments.length}`);
  };

  return (
    <section>
      <output aria-label='Upload result'>{message}</output>
      <output aria-label='Upload error'>{errorMessage}</output>
      <output aria-label='Uploaded callback count'>{uploadedCount}</output>
      <button
        type='button'
        onClick={() => {
          void handlers.handleCancelFile('before-upload.pdf');
        }}
      >
        Cancel before upload
      </button>
      <button
        type='button'
        onClick={() => {
          void uploadDocuments();
        }}
      >
        Upload documents
      </button>
      <button
        type='button'
        onClick={() => {
          void handlers.handleCancelFile('report.pdf').then(() => {
            setMessage('Cancel complete');
          });
        }}
      >
        Cancel uploaded file
      </button>
      <button
        type='button'
        onClick={() => {
          void uploadWithoutForm();
        }}
      >
        Upload without form
      </button>
    </section>
  );
};

const meta = {
  component: UploadHandlersHarness,
  title: 'TA/useUploadHandlers',
} satisfies Meta<typeof UploadHandlersHarness>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HandlesUploadResults: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const restoreMethods = [
      overrideMethod(ProgressClient.prototype, 'getProgressUploadId', () =>
        Promise.resolve(progressUploadId),
      ),
      overrideMethod(ProgressClient.prototype, 'getProgress', () =>
        Promise.resolve({ status: 'Completed', percent: 100 }),
      ),
      overrideMethod(ProgressClient.prototype, 'deleteProgressStatistics', () =>
        Promise.resolve(),
      ),
      overrideMethod(ProgressClient.prototype, 'cancelFile', () => {
        if (cancelFails) {
          return Promise.reject(new Error('Cancellation failed'));
        }
        return Promise.resolve();
      }),
      overrideMethod(
        RequestForPatternApprovalClient.prototype,
        'addDocuments',
        () => {
          if (uploadResponse instanceof Error) {
            return Promise.reject(uploadResponse);
          }
          return Promise.resolve(uploadResponse);
        },
      ),
    ];
    try {
      await userEvent.click(
        canvas.getByRole('button', { name: 'Cancel before upload' }),
      );
      progressUploadId = 'story-progress-id';
      uploadResponse = {
        uploadId: 'story-result-id',
        form: {
          documents: [
            {
              id: 'document-1',
              attachmentName: 'report.pdf',
              attachmentType: 'Report',
              attachmentMimeType: 'application/pdf',
              attachmentSize: 8,
              documentLocked: false,
              documentBytes: new Uint8Array([1, 2, 3]),
            },
            { id: 'document-2', attachmentName: 'notes.txt' },
          ],
        },
      };
      await userEvent.click(
        canvas.getByRole('button', { name: 'Upload documents' }),
      );
      await expect(canvas.getByLabelText('Upload result')).toHaveTextContent(
        'Uploaded mapped-report.pdf',
      );
      await expect(
        canvas.getByLabelText('Uploaded callback count'),
      ).toHaveTextContent('2');

      cancelFails = false;
      await userEvent.click(
        canvas.getByRole('button', { name: 'Cancel uploaded file' }),
      );
      await expect(canvas.getByLabelText('Upload result')).toHaveTextContent(
        'Cancel complete',
      );
      cancelFails = true;
      await userEvent.click(
        canvas.getByRole('button', { name: 'Cancel uploaded file' }),
      );
      await expect(canvas.getByLabelText('Upload result')).toHaveTextContent(
        'Cancel complete',
      );

      progressUploadId = '';
      uploadResponse = { uploadId: undefined };
      await userEvent.click(
        canvas.getByRole('button', { name: 'Upload without form' }),
      );
      await expect(canvas.getByLabelText('Upload result')).toHaveTextContent(
        'Fallback upload 0',
      );
      uploadResponse = {
        form: {
          documents: [{ id: 'document-3', attachmentName: 'plain.pdf' }],
        },
      };
      await userEvent.click(
        canvas.getByRole('button', { name: 'Upload without form' }),
      );
      await expect(canvas.getByLabelText('Upload result')).toHaveTextContent(
        'Fallback upload 1',
      );
      uploadResponse = new Error('Upload failed');
      await userEvent.click(
        canvas.getByRole('button', { name: 'Upload without form' }),
      );
      await expect(canvas.getByLabelText('Upload error')).toHaveTextContent(
        'Fallback upload error handled',
      );
    } finally {
      const restoreInReverseOrder = restoreMethods.toReversed();
      restoreInReverseOrder.forEach((restore) => {
        restore();
      });
      cancelFails = false;
      progressUploadId = '';
      uploadResponse = {};
    }
  },
};
