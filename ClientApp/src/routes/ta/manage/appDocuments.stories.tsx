import preview from '../../../../../.storybook/preview';
import { expect, fn, userEvent, waitFor } from 'storybook/test';
import { http, HttpResponse } from 'msw/http';
import { useNavigate } from 'react-router';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import ApplicationDocuments from './appDocuments';

const document = {
  id: 'application-document-1',
  attachmentName: 'calibration-certificate.pdf',
  attachmentSize: '8',
  attachmentCategory: 'Certificate',
  documentLocked: false,
  documentBytes: 'ZG9jdW1lbnQ=',
};

const documentsResponse = {
  form: {
    documents: [document],
  },
};

const commitRequest = fn();

const RemoveApplicationId = () => {
  const navigate = useNavigate();

  return (
    <button
      type='button'
      onClick={() => {
        void navigate('/ta/manage?tab=documents');
      }}
    >
      Remove application ID
    </button>
  );
};

/**
 * `ApplicationDocuments` is the "Documents" tab of the type-approval management surface.
 * It loads the application's supporting documents into a React Hook Form form and lets the
 * applicant add/commit additional certificates. The story renders the tab shell; the
 * document list is loaded from an API not served in Storybook.
 */
const meta = preview.meta({
  title: 'Routes/TypeApproval/Manage/ApplicationDocuments',
  component: ApplicationDocuments,
  decorators: [withPortalProviders],
  beforeEach: ({ msw }) => {
    commitRequest.mockClear();
    msw.use(
      http.get('*/api/request-for-pattern-approval/PA-1/app-documents', () =>
        HttpResponse.json(documentsResponse),
      ),
      http.put(
        '*/api/request-for-pattern-approval/PA-1/commit-app-documents',
        async ({ request }) => {
          commitRequest(await request.json());
          return HttpResponse.json(documentsResponse);
        },
      ),
    );
  },
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      initialEntries: ['/ta/PA-1/manage?tab=documents'],
      routePath: '/ta/:id/manage',
    },
  },
});

export const DocumentsTab = meta.story({
  play: async ({ canvas }) => {
    await canvas.findByRole('button', { name: 'Commit' });
    await expect(
      canvas.getByRole('heading', { name: 'Documents' }),
    ).toBeInTheDocument();
  },
});

export const MissingApplicationIdHidesCommit = meta.story({
  parameters: {
    portal: {
      initialEntries: ['/ta/manage?tab=documents'],
      routePath: '*',
    },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Documents' }),
    ).toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'Commit' })).toBeNull();
  },
});

export const HandlesDocumentLoadFailure = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('*/api/request-for-pattern-approval/PA-1/app-documents', () =>
        HttpResponse.json({ message: 'Unavailable.' }, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Documents' }),
    ).toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'Commit' })).toBeNull();
  },
});

export const UsesEmptyDocumentResponseFallback = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('*/api/request-for-pattern-approval/PA-1/app-documents', () =>
        HttpResponse.json({}),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Documents' }),
    ).toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'Commit' })).toBeNull();
  },
});

export const LoadsInstrumentDetails = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('*/api/request-for-pattern-approval/PA-1/app-documents', () =>
        HttpResponse.json({
          form: {
            documents: [document],
            instrumentCategory: 'category-1',
            instrumentType: 'type-1',
          },
        }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('button', { name: 'Commit' }),
    ).toBeVisible();
  },
});

export const RemovesApplicationIdBeforeCommit = meta.story({
  render: () => (
    <>
      <ApplicationDocuments />
      <RemoveApplicationId />
    </>
  ),
  parameters: {
    portal: {
      initialEntries: ['/ta/PA-1/manage?tab=documents'],
      routePath: '/ta/:id?/manage',
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Remove application ID' }),
    );
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Commit' }),
    );
    await expect(
      canvas.queryByText('A server error occurred. Please try again.'),
    ).toBeNull();
  },
});

export const UploadFailureKeepsExistingDocuments = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('/api/progress', () => HttpResponse.json('upload-id')),
      http.post('*/api/request-for-pattern-approval/add-documents', () =>
        HttpResponse.json({ message: 'Upload rejected.' }, { status: 500 }),
      ),
      http.get('/api/progress/upload-id', () =>
        HttpResponse.json({ status: 'Completed', percent: 100, files: [] }),
      ),
      http.delete('/api/progress/upload-id/delete', () =>
        HttpResponse.json(true),
      ),
    );
  },
  play: async ({ canvas }) => {
    await canvas.findByRole('button', { name: 'Commit' });
    const file = new File(['document'], 'rejected-document.pdf', {
      type: 'application/pdf',
    });
    await userEvent.upload(
      canvas.getByTestId('drag-upload-form.documents'),
      file,
    );
    await waitFor(() => expect(canvas.queryByText(file.name)).toBeNull());
    await expect(canvas.getByRole('button', { name: 'Commit' })).toBeVisible();
  },
});

export const UploadsAndMapsManagedDocument = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('/api/progress', () => HttpResponse.json('upload-id')),
      http.post('*/api/request-for-pattern-approval/add-documents', () =>
        HttpResponse.json({
          uploadId: 'upload-id',
          form: {
            documents: [
              {
                id: 'uploaded-document-1',
                attachmentName: 'new-supporting-document.pdf',
                attachmentSize: '8',
                attachmentCategory: 'Certificate',
              },
              {
                id: 'uploaded-document-2',
                attachmentName: 'managed-supporting-document.pdf',
                attachmentSize: '8',
                attachmentCategory: 'Certificate',
                documentLocked: true,
                documentBytes: 'ZG9jdW1lbnQ=',
              },
            ],
          },
        }),
      ),
      http.get('/api/progress/upload-id', () =>
        HttpResponse.json({ status: 'Completed', percent: 100, files: [] }),
      ),
      http.delete('/api/progress/upload-id/delete', () =>
        HttpResponse.json(true),
      ),
    );
  },
  play: async ({ canvas }) => {
    await canvas.findByRole('button', { name: 'Commit' });
    const file = new File(['document'], 'new-supporting-document.pdf', {
      type: 'application/pdf',
    });
    await userEvent.upload(
      canvas.getByTestId('drag-upload-form.documents'),
      file,
    );
    await expect(await canvas.findByText(file.name)).toBeVisible();
    await expect(
      await canvas.findByRole('button', { name: 'Commit' }),
    ).toBeVisible();
  },
});

export const CommitsDocumentsWithoutSendingBytes = meta.story({
  play: async ({ canvas, userEvent }) => {
    const commitButton = await canvas.findByRole('button', { name: 'Commit' });
    await userEvent.click(commitButton);

    await waitFor(() => expect(commitRequest).toHaveBeenCalledTimes(1));
    await expect(commitRequest).toHaveBeenCalledWith({
      form: {
        documents: [
          {
            id: document.id,
            attachmentName: document.attachmentName,
            attachmentSize: document.attachmentSize,
            attachmentCategory: document.attachmentCategory,
            documentLocked: false,
          },
        ],
      },
    });
  },
});

export const ShowsGenericServerFailure = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.put(
        '*/api/request-for-pattern-approval/PA-1/commit-app-documents',
        () =>
          HttpResponse.json({ message: 'Commit rejected.' }, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Commit' }),
    );
    await expect(
      await canvas.findByText('A server error occurred. Please try again.'),
    ).toBeVisible();
  },
});
