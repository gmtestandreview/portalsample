import preview from '../../../../.storybook/preview';
import { useEffect, useState } from 'react';
import {
  within,
  expect,
  fireEvent,
  fn,
  screen,
  userEvent,
  waitFor,
} from 'storybook/test';
import { useFormContext } from 'react-hook-form';
import { http, HttpResponse } from 'msw';
import { withPortalProviders } from '../../storybook/storybookHarness';
import type { PortalLocationObservation } from '../../storybook/storybookHarness';
import { PatternApprovalRequiredValues } from '../../api/web-api-client';
import RhfSupportingDocuments from './rhfSupportingDocuments';
import { FileStatus, ValidationMessages } from './types';
import {
  clearDashboardNotification,
  getDashboardNotification,
  setDashboardNotification,
} from '../../storage/notification';

const setTargetOrganisation = fn();
const apiRequest = fn();
const observedLocations: PortalLocationObservation[] = [];
const observeLocation = (location: PortalLocationObservation) => {
  observedLocations.push(location);
};

const savedDocument = {
  id: 'supporting-doc-saved',
  attachmentName: 'saved-supporting-document.pdf',
  attachmentSize: '8',
  attachmentCategory: 'Certificate',
};

const createDocumentFile = () =>
  new File(['document'], 'supporting-document.pdf', {
    type: 'application/pdf',
  });

const SeedSupportingDocumentsError = () => {
  const { setError } = useFormContext();
  useEffect(() => {
    setError('supportingDocuments.form.documents', {
      type: 'manual',
      message: 'Add at least one supporting document.',
    });
  }, [setError]);
  return null;
};

const RemovableSupportingDocuments = ({
  args,
}: {
  args: Parameters<typeof RhfSupportingDocuments>[0];
}) => {
  const [isVisible, setIsVisible] = useState(true);
  return (
    <>
      <button
        type='button'
        onClick={() => {
          setIsVisible(false);
        }}
      >
        Finish upload
      </button>
      {isVisible && <RhfSupportingDocuments {...args} />}
    </>
  );
};

/**
 * `RhfSupportingDocuments` is the document-upload step of the type-approval wizard. It
 * wraps the `RhfAttachment` multi-file control with the application's upload/delete
 * behaviour and validation messaging. It is bound to the form documents array named
 * by `name`; the story provides that context plus stub upload callbacks.
 */
const meta = preview.meta({
  title: 'Routes/TypeApproval/SupportingDocuments',
  component: RhfSupportingDocuments,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      initialEntries: ['/ta/PA-1/supporting-documents'],
      routePath: '/ta/:id/supporting-documents',
      observeLocation,
      rhf: {
        defaultValues: {
          supportingDocuments: { form: { documents: [] } },
        },
      },
    },
  },
  args: {
    name: 'supportingDocuments.form.documents',
    isSummary: false,
    attachment: { onUploadFiles: fn(() => Promise.resolve([])) },
    onUploadAttachment: fn(() => Promise.resolve([])),
  },
});

export const EditStep = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('heading', {
        name: 'Upload one or more supporting documents',
      }),
    ).toBeVisible();
  },
});

export const UploadUsesAuthenticatedCallback = meta.story({
  args: {
    onUploadAttachment: fn(() =>
      Promise.resolve([
        {
          id: 'supporting-doc-1',
          attachmentName: 'supporting-document.pdf',
          attachmentSize: '8',
          attachmentCategory: 'Certificate',
        },
      ]),
    ),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const file = createDocumentFile();

    await userEvent.upload(
      canvas.getByTestId('drag-upload-supportingDocuments.form.documents'),
      file,
    );
    await expect(await canvas.findByText(file.name)).toBeVisible();
    await expect(args.onUploadAttachment).toHaveBeenCalledWith(
      'mock-access-token',
      [expect.objectContaining({ fileName: file.name })],
    );
  },
});

export const UploadUsesAttachmentFallback = meta.story({
  args: {
    onUploadAttachment: undefined,
    attachment: {
      onUploadFiles: fn(() => Promise.resolve([])),
    },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const file = createDocumentFile();

    await userEvent.upload(
      canvas.getByTestId('drag-upload-supportingDocuments.form.documents'),
      file,
    );
    await expect(args.attachment.onUploadFiles).toHaveBeenCalledWith([file]);
  },
});

export const UploadShowsServerValidationErrors = meta.story({
  args: {
    onUploadAttachment: fn(() =>
      Promise.reject(
        Object.assign(new Error('Document validation failed.'), {
          errors: {
            first: ['The document was rejected.'],
            second: ['Choose a different document.'],
          },
        }),
      ),
    ),
  },
  play: async ({ canvasElement, userEvent: storyUserEvent }) => {
    const canvas = within(canvasElement);

    await storyUserEvent.upload(
      canvas.getByTestId('drag-upload-supportingDocuments.form.documents'),
      createDocumentFile(),
    );
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'The document was rejected.',
    );
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'Choose a different document.',
    );
  },
});

export const UploadShowsServerErrorTitle = meta.story({
  args: {
    onUploadAttachment: fn(() =>
      Promise.reject(
        Object.assign(new Error('Upload failed.'), {
          title: 'The document could not be saved.',
        }),
      ),
    ),
  },
  play: async ({ canvasElement, userEvent: storyUserEvent }) => {
    const canvas = within(canvasElement);
    await storyUserEvent.upload(
      canvas.getByTestId('drag-upload-supportingDocuments.form.documents'),
      createDocumentFile(),
    );
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'The document could not be saved.',
    );
  },
});

export const UploadWithoutServerDetailsClearsTheError = meta.story({
  args: {
    onUploadAttachment: fn(() => Promise.reject(new Error('Upload failed.'))),
  },
  play: async ({ canvasElement, userEvent: storyUserEvent }) => {
    const canvas = within(canvasElement);

    await storyUserEvent.upload(
      canvas.getByTestId('drag-upload-supportingDocuments.form.documents'),
      createDocumentFile(),
    );
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  },
});

export const ThirdPartyAccessDenied = meta.story({
  args: {
    onUploadAttachment: fn(() =>
      Promise.reject(
        Object.assign(new Error('Access denied.'), {
          status: 403,
          title: 'No third-party access to this application.',
        }),
      ),
    ),
  },
  parameters: {
    portal: {
      accountDispatch: { setTargetOrganisation },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const previousNotification = getDashboardNotification();
    setTargetOrganisation.mockClear();
    clearDashboardNotification();

    try {
      await userEvent.upload(
        canvas.getByTestId('drag-upload-supportingDocuments.form.documents'),
        createDocumentFile(),
      );
      await expect(setTargetOrganisation).toHaveBeenCalledWith(
        '00000000000',
        'Storybook Organisation',
      );
      await expect(getDashboardNotification()?.message).toContain(
        'You no longer have access to the records',
      );
    } finally {
      clearDashboardNotification();
      if (previousNotification) {
        setDashboardNotification(previousNotification);
      }
    }
  },
});

export const ThirdPartyAccessDeniedWithoutOrganisationDetails = meta.story({
  args: {
    onUploadAttachment: fn(() =>
      Promise.reject(
        Object.assign(new Error('Access denied.'), {
          status: 403,
          title: 'No third-party access to this application.',
        }),
      ),
    ),
  },
  parameters: {
    portal: {
      accountDetails: {
        abn: undefined,
        organisation: undefined,
        targetOrganisation: undefined,
      },
      accountDispatch: { setTargetOrganisation },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const previousNotification = getDashboardNotification();
    setTargetOrganisation.mockClear();
    clearDashboardNotification();

    try {
      await userEvent.upload(
        canvas.getByTestId('drag-upload-supportingDocuments.form.documents'),
        createDocumentFile(),
      );
      await expect(setTargetOrganisation).toHaveBeenCalledWith('', '');
      await expect(getDashboardNotification()?.message).toContain(
        'Your changes have not been saved.',
      );
    } finally {
      clearDashboardNotification();
      if (previousNotification) {
        setDashboardNotification(previousNotification);
      }
    }
  },
});

export const ShowsInstrumentReferencesForANewCertificate = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          form: {
            patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
            instrumentCategory: '11111111-1111-4111-8111-111111111111',
            instrumentType: '22222222-2222-4222-8222-222222222222',
          },
          supportingDocuments: {
            form: {
              documents: [],
            },
          },
        },
      },
    },
  },
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/lookup/info-panel-content', () =>
        HttpResponse.json([
          {
            requirementsLink: 'https://example.com/instrument-requirements',
            requirements: 'Instrument requirements',
          },
        ]),
      ),
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByText('Instrument requirements'),
    ).toBeVisible();
    await expect(
      canvas.getByRole('link', { name: /instrument requirements/i }),
    ).toHaveAttribute('href', 'https://example.com/instrument-requirements');
  },
});

export const ShowsFormValidationErrors = meta.story({
  render: (args) => (
    <>
      <SeedSupportingDocumentsError />
      <RhfSupportingDocuments {...args} />
    </>
  ),
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByRole('alert'),
    ).toHaveTextContent('Add at least one supporting document.');
  },
});

export const KeepsProgressWhileUploadIsActive = meta.story({
  args: { uploading: true, setProgress: fn() },
  render: (args) => <RemovableSupportingDocuments args={args} />,
  play: async ({ canvas, args, userEvent: storyUserEvent }) => {
    await storyUserEvent.click(
      canvas.getByRole('button', { name: 'Finish upload' }),
    );
    await expect(args.setProgress).not.toHaveBeenCalled();
  },
});

export const EmptyFileSelectionDoesNotUpload = meta.story({
  play: async ({ canvas, args }) => {
    await fireEvent.change(
      canvas.getByTestId('drag-upload-supportingDocuments.form.documents'),
      { target: { files: [] } },
    );
    await expect(args.onUploadAttachment).not.toHaveBeenCalled();
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  },
});

export const SummaryWithoutDocuments = meta.story({
  args: { isSummary: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('No details added')).toBeVisible();
    await expect(
      canvas.getByRole('heading', {
        name: 'Uploaded supporting documents',
      }),
    ).toBeVisible();
  },
});

export const SuppressesDocumentChanges = meta.story({
  args: { suppressDocChanges: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText(/documents cannot be changed once committed/i),
    ).toBeVisible();
  },
});

export const ShowsCombinedUploadAndExternalErrorsOnce = meta.story({
  args: {
    externalErrors: ['Error uploading report.pdf'],
    progress: {
      status: FileStatus.Completed,
      percent: 100,
      files: [{ fileName: 'report.pdf', status: FileStatus.Failed }],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const errorMessage = 'Error uploading report.pdf';

    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      errorMessage,
    );
    await expect(canvas.getAllByText(errorMessage)).toHaveLength(1);
  },
});

export const HidesInitialRequiredCategoryError = meta.story({
  args: {
    externalErrors: [ValidationMessages.RequiredTag],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
  },
});

export const HidesRequiredCategoryWhenAnotherErrorIsPresent = meta.story({
  args: {
    externalErrors: [
      ValidationMessages.RequiredTag,
      'Review the uploaded document.',
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const alert = await canvas.findByRole('alert');
    await expect(alert).toHaveTextContent('Review the uploaded document.');
    await expect(alert).not.toHaveTextContent(ValidationMessages.RequiredTag);
  },
});

export const ScrollsToRequiredDocumentError = meta.story({
  args: { externalErrors: [ValidationMessages.RequiredDoc] },
  play: async ({ canvasElement }) => {
    await expect(
      await within(canvasElement).findByRole('alert'),
    ).toHaveTextContent(ValidationMessages.RequiredDoc);
  },
});

export const DeletesSavedDocument = meta.story({
  args: {
    onDeleteSuccess: fn(),
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          supportingDocuments: { form: { documents: [savedDocument] } },
        },
      },
    },
  },
  beforeEach: ({ msw }) => {
    msw.use(
      http.put(
        '*/api/request-for-pattern-approval/delete-document',
        ({ request }) => {
          apiRequest(request);
          return new HttpResponse(null, { status: 204 });
        },
      ),
    );
  },
  play: async ({ canvasElement, userEvent: storyUserEvent, args }) => {
    const canvas = within(canvasElement);
    apiRequest.mockClear();

    await storyUserEvent.click(
      canvas.getByRole('button', {
        name: 'Delete saved-supporting-document.pdf',
      }),
    );
    await storyUserEvent.click(
      await screen.findByRole('button', { name: 'Yes, delete' }),
    );
    await waitFor(() =>
      expect(args.onDeleteSuccess).toHaveBeenCalledWith(true),
    );
    await expect(apiRequest).toHaveBeenCalledTimes(1);
  },
});

export const DeletesSavedDocumentWithoutSuccessCallback = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          supportingDocuments: { form: { documents: [savedDocument] } },
        },
      },
    },
  },
  beforeEach: ({ msw }) => {
    apiRequest.mockClear();
    msw.use(
      http.put(
        '*/api/request-for-pattern-approval/delete-document',
        ({ request }) => {
          apiRequest(request);
          return new HttpResponse(null, { status: 204 });
        },
      ),
    );
  },
  play: async ({ canvasElement, userEvent: storyUserEvent }) => {
    const canvas = within(canvasElement);
    await storyUserEvent.click(
      canvas.getByRole('button', {
        name: 'Delete saved-supporting-document.pdf',
      }),
    );
    await storyUserEvent.click(
      await screen.findByRole('button', { name: 'Yes, delete' }),
    );
    await waitFor(() => expect(apiRequest).toHaveBeenCalledTimes(1));
  },
});

export const SavesCategoryForSavedDocument = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          supportingDocuments: { form: { documents: [savedDocument] } },
        },
      },
    },
  },
  beforeEach: ({ msw }) => {
    observedLocations.length = 0;
    msw.use(
      http.put(
        '*/api/request-for-pattern-approval/update-category',
        ({ request }) => {
          apiRequest(request);
          return new HttpResponse(null, { status: 204 });
        },
      ),
    );
  },
  play: async ({ canvasElement, userEvent: storyUserEvent }) => {
    const canvas = within(canvasElement);
    apiRequest.mockClear();

    await storyUserEvent.click(
      canvas.getByRole('button', { name: 'Certificate Category' }),
    );
    await storyUserEvent.click(
      await screen.findByRole('option', { name: 'Other' }),
    );
    await expect(
      observedLocations.some(({ params }) => params['id'] === 'PA-1'),
    ).toBe(true);
    await waitFor(() => expect(apiRequest).toHaveBeenCalledTimes(1));
  },
});

export const IgnoresEmptyCategoryForSavedDocument = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          supportingDocuments: { form: { documents: [savedDocument] } },
        },
      },
    },
  },
  play: async ({ canvasElement, userEvent: storyUserEvent }) => {
    const canvas = within(canvasElement);
    apiRequest.mockClear();
    await storyUserEvent.click(
      canvas.getByRole('button', { name: 'Certificate Category' }),
    );
    await storyUserEvent.click(
      await screen.findByRole('option', { name: 'Select' }),
    );
    await expect(apiRequest).not.toHaveBeenCalled();
  },
});
