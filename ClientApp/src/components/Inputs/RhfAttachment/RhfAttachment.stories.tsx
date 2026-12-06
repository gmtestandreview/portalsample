import { useState } from 'react';
import type { ComponentProps, Dispatch, SetStateAction } from 'react';
import { useFormContext } from 'react-hook-form';
import preview from '../../../../../.storybook/preview';
import {
  within,
  expect,
  fireEvent,
  fn,
  mocked,
  screen,
  userEvent,
  waitFor,
} from 'storybook/test';
import type { AttachmentDto } from '../../../api/web-api-client';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import {
  categoryPath,
  createMutationGate,
  matchesSnapshot,
  readAttachments,
  remainingUnlockedCount,
  sameUnidentifiedAttachment,
  snapshotAttachments,
  validateSelection,
} from './attachmentContracts';
import RhfAttachment from '.';

type AttachmentErrorHarnessProps = ComponentProps<typeof RhfAttachment>;

const AttachmentErrorHarness = (
  props: Readonly<AttachmentErrorHarnessProps>,
) => {
  const [errors, setErrors] = useState<string[]>([]);
  const updateErrors: Dispatch<SetStateAction<string[]>> = (action) => {
    props.setErrors(action);
    setErrors(action);
  };

  return (
    <div>
      <RhfAttachment {...props} setErrors={updateErrors} />
      {[...new Set(errors)].map((error) => (
        <div key={error} role='alert'>
          {error}
        </div>
      ))}
    </div>
  );
};

const AttachmentValidationHarness = (
  props: Readonly<AttachmentErrorHarnessProps>,
) => {
  const { handleSubmit, setError } = useFormContext();

  return (
    <div>
      <RhfAttachment {...props} />
      <button
        type='button'
        onClick={() => {
          void handleSubmit(() => {
            setError(props.name, {
              type: 'manual',
              message: 'Choose at least one attachment.',
            });
          })();
        }}
      >
        Submit with attachment error
      </button>
    </div>
  );
};

const chooseCategory = async (button: HTMLElement, category: string) => {
  await userEvent.click(button);
  await userEvent.click(screen.getByRole('option', { name: category }));
};

/**
 * React Hook Form counterpart of `AttachmentNew`. It binds to an attachment
 * list field and must render inside a `FormProvider`; the portal harness
 * supplies one through the `portal.rhf` story parameter.
 */
const savedDocument: AttachmentDto = {
  id: 'doc-1',
  attachmentName: 'saved.pdf',
  attachmentSize: '12345',
  attachmentCategory: 'Certificate',
};

const meta = preview.meta({
  title: 'Components/Inputs/Attachment/RhfAttachment',
  component: RhfAttachment,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      rhf: { defaultValues: { documents: [] } },
    },
  },
  args: {
    name: 'documents',
    label: 'Drag and drop files here',
    ariaLabel: 'Upload supporting documents',
    allowMultiple: true,
    maxFiles: 5,
    allowedTypes: '.pdf,.jpg,.png',
    maxSizeInMB: 10,
    inlineHelp: 'Accepted formats: PDF, JPG, PNG.',
    setErrors: fn(),
    onUploadFiles: fn(() =>
      Promise.resolve([
        {
          id: 'doc-1',
          attachmentName: 'saved.pdf',
          attachmentSize: '12345',
          attachmentCategory: 'Certificate',
        },
      ]),
    ),
    onDeleteFile: fn(),
  },
});

export const EmptyUploader = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('Drag and drop files here')).toBeVisible();
    await expect(
      canvas.getByRole('button', { name: 'Browse files' }),
    ).toBeEnabled();
    await userEvent.click(canvas.getByText('Drag and drop files here'));
    await userEvent.click(canvas.getByTestId('documents'));
  },
});

export const UploadsAFile = meta.story({
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const file = new File(['pdf'], 'saved.pdf', { type: 'application/pdf' });

    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), file);

    await expect(await canvas.findByText('saved.pdf')).toBeVisible();
    await expect(args.onUploadFiles).toHaveBeenCalledTimes(1);
    await expect(
      canvas.getByRole('button', { name: 'Category' }),
    ).toHaveTextContent('Certificate');
  },
});

export const WithSavedDocument = meta.story({
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('saved.pdf')).toBeVisible();
    await expect(
      canvas.getByRole('heading', { name: '1 files uploaded' }),
    ).toBeVisible();
  },
});

export const Summary = meta.story({
  args: { isSummary: true },
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('saved.pdf')).toBeVisible();
    await expect(
      canvas.queryByRole('button', { name: 'Browse files' }),
    ).not.toBeInTheDocument();
  },
});

const assertValidAttachmentReads = async () => {
  const legacy = {
    attachmentName: 'legacy.pdf',
    attachmentCategory: 'Other',
  };
  const valid = {
    ...savedDocument,
    documentLocked: false,
    attachmentModifiedDate: new Date('2026-01-01T00:00:00.000Z'),
  };
  await expect(readAttachments(null)).toEqual({
    valid: true,
    items: [],
    scalar: false,
  });
  await expect(readAttachments(legacy)).toEqual({
    valid: true,
    items: [legacy],
    scalar: true,
  });
  await expect(readAttachments([valid, legacy])).toEqual({
    valid: true,
    items: [valid, legacy],
    scalar: false,
  });
};

const assertInvalidAttachmentReads = async () => {
  await expect(readAttachments([null])).toMatchObject({ valid: false });
  await expect(readAttachments([{}])).toMatchObject({ valid: false });
  await expect(readAttachments([{ attachmentName: 42 }])).toMatchObject({
    valid: false,
  });
  await expect(
    readAttachments([{ attachmentName: 'wrong.pdf', attachmentSize: true }]),
  ).toMatchObject({ valid: false });
  await expect(
    readAttachments([{ attachmentName: 'wrong.pdf', documentLocked: 'yes' }]),
  ).toMatchObject({ valid: false });
  await expect(
    readAttachments([
      { attachmentName: 'wrong.pdf', attachmentModifiedDate: 42 },
    ]),
  ).toMatchObject({ valid: false });
};

const assertAttachmentIdentityRules = async () => {
  const otherUnlocked = {
    id: 'doc-2',
    attachmentName: 'second.pdf',
  };
  const locked = {
    id: 'doc-3',
    attachmentName: 'locked.pdf',
    documentLocked: true,
  };
  await expect(readAttachments([savedDocument, savedDocument])).toMatchObject({
    valid: false,
  });
  await expect(
    readAttachments([savedDocument, { ...savedDocument }]),
  ).toMatchObject({ valid: false });
  await expect(categoryPath('documents', 2, true)).toBe(
    'documents.attachmentCategory',
  );
  await expect(categoryPath('documents', 2, false)).toBe(
    'documents.2.attachmentCategory',
  );
  await expect(
    remainingUnlockedCount([savedDocument, otherUnlocked, locked], 'doc-1'),
  ).toBe(1);
};

const assertSelectionRules = async () => {
  const validFile = new File(['pdf'], 'valid.pdf');
  const wrongType = new File(['text'], 'notes.txt');
  const missingExtension = new File(['text'], 'README');
  await expect(validateSelection([validFile], '.pdf,.png', 5, true)).toEqual(
    [],
  );
  await expect(
    validateSelection(
      [wrongType, missingExtension, validFile],
      '.pdf,.png',
      2,
      true,
    ),
  ).toHaveLength(3);
  await expect(
    validateSelection([validFile, validFile], '.pdf', 5, false),
  ).toHaveLength(1);
};

const assertSnapshotRules = async () => {
  const unidentified = {
    attachmentName: 'legacy.pdf',
    attachmentCategory: 'Certificate',
  };
  const snapshot = snapshotAttachments([savedDocument]);
  await expect(matchesSnapshot(snapshot, [{ ...savedDocument }])).toBe(true);
  await expect(
    matchesSnapshot(snapshot, [
      { ...savedDocument, attachmentCategory: 'Manual' },
    ]),
  ).toBe(false);
  await expect(matchesSnapshot(snapshot, [])).toBe(false);
  await expect(
    sameUnidentifiedAttachment(unidentified, {
      ...unidentified,
      attachmentCategory: 'Manual',
    }),
  ).toBe(true);
  await expect(
    sameUnidentifiedAttachment(unidentified, {
      ...unidentified,
      attachmentName: 'different.pdf',
    }),
  ).toBe(false);
  await expect(
    sameUnidentifiedAttachment(savedDocument, { ...savedDocument }),
  ).toBe(false);
};

const assertMutationGateRules = async () => {
  const gate = createMutationGate();
  await expect(gate.acquire()).toBe(true);
  await expect(gate.acquire()).toBe(false);
  gate.release();
  await expect(gate.acquire()).toBe(true);
};

export const AttachmentContracts = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Drag and drop files here')).toBeVisible();
    await assertValidAttachmentReads();
    await assertInvalidAttachmentReads();
    await assertAttachmentIdentityRules();
    await assertSelectionRules();
    await assertSnapshotRules();
    await assertMutationGateRules();
  },
});

export const RejectsInvalidSelection = meta.story({
  args: { maxFiles: 1, allowedTypes: '.pdf,application/pdf' },
  render: (args) => <AttachmentErrorHarness {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    const files = [
      new File(['text'], 'notes.txt', { type: 'application/pdf' }),
      new File(['pdf'], 'valid.pdf', { type: 'application/pdf' }),
    ];
    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), files);
    await expect(args.setErrors).toHaveBeenCalled();
    await expect(args.onUploadFiles).not.toHaveBeenCalled();
    await expect(
      canvas.getByText(/The files selected have not been uploaded/u),
    ).toBeVisible();
  },
});

export const AcceptsSingleAllowedType = meta.story({
  args: { allowedTypes: '.pdf' },
  render: (args) => <AttachmentErrorHarness {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const file = new File(['pdf'], 'notes.pdf', { type: 'application/pdf' });

    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), file);

    await expect(await canvas.findByText('saved.pdf')).toBeVisible();
    await expect(args.onUploadFiles).toHaveBeenCalledTimes(1);
  },
});

export const IgnoresNullFileList = meta.story({
  render: (args) => <AttachmentErrorHarness {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByTestId('drag-upload-documents');

    Object.defineProperty(input, 'files', { configurable: true, value: null });
    await fireEvent.change(input);

    await expect(args.onUploadFiles).not.toHaveBeenCalled();
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument();
  },
});

export const FiltersOversizedFiles = meta.story({
  args: { maxSizeInMB: 1 },
  render: (args) => <AttachmentErrorHarness {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    const accepted = new File(['pdf'], 'valid.pdf');
    const oversized = new File([new Uint8Array(1_048_577)], 'large.pdf');
    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), [
      accepted,
      oversized,
    ]);
    await expect(args.onUploadFiles).toHaveBeenCalledWith([accepted]);
    await expect(canvas.findByText('saved.pdf')).resolves.toBeVisible();
    await expect(args.setErrors).toHaveBeenCalled();
    await expect(
      canvas.getByText(/large\.pdf exceeds the 1 mb limit/iu),
    ).toBeVisible();
  },
});

export const UploadServiceFailure = meta.story({
  render: (args) => <AttachmentErrorHarness {...args} />,
  args: {
    onUploadFiles: fn(() =>
      Promise.reject(
        Object.assign(new Error('Upload rejected'), {
          errors: { documents: ['Upload was rejected.'] },
        }),
      ),
    ),
  },
  play: async ({ canvas, userEvent, args }) => {
    const file = new File(['pdf'], 'valid.pdf');
    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), file);
    await expect(args.onUploadFiles).toHaveBeenCalledTimes(1);
    await expect(args.setErrors).toHaveBeenCalled();
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'Upload was rejected.',
    );
    await expect(canvas.queryByText('saved.pdf')).not.toBeInTheDocument();
  },
});

export const UploadServiceFailureWithoutDetails = meta.story({
  args: {
    onUploadFiles: fn(() => Promise.reject(new Error('Upload rejected'))),
  },
  render: (args) => <AttachmentErrorHarness {...args} />,
  play: async ({ canvas, userEvent, args }) => {
    const file = new File(['pdf'], 'valid.pdf');
    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), file);
    await expect(args.onUploadFiles).toHaveBeenCalledTimes(1);
    await expect(args.setErrors).toHaveBeenCalled();
    await expect(canvas.queryByRole('alert')).toBeNull();
  },
});

export const ScalarUploadResult = meta.story({
  args: {
    onUploadFiles: fn(() => Promise.resolve(savedDocument)),
  },
  play: async ({ canvas }) => {
    const file = new File(['pdf'], 'saved.pdf');
    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), file);
    await expect(canvas.findByText('saved.pdf')).resolves.toBeVisible();
  },
});

export const DeletesSavedDocument = meta.story({
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Delete saved.pdf' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, delete' }),
    );
    await expect(args.onDeleteFile).toHaveBeenCalledWith('doc-1');
    await expect(canvas.queryByText('saved.pdf')).not.toBeInTheDocument();
  },
});

export const EmptySummary = meta.story({
  args: { isSummary: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No details added')).toBeVisible();
  },
});

export const RejectsWrongExtension = meta.story({
  args: { allowedTypes: '.pdf,application/pdf' },
  render: (args) => <AttachmentErrorHarness {...args} />,
  play: async ({ canvas, userEvent }) => {
    const file = new File(['text'], 'notes.txt', { type: 'application/pdf' });
    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), file);
    await expect(
      canvas.getByText(
        'File must be one of the following types: .pdf, application/pdf',
      ),
    ).toBeVisible();
  },
});

export const RejectsSingleOversizedFile = meta.story({
  args: { maxSizeInMB: 1 },
  render: (args) => <AttachmentErrorHarness {...args} />,
  play: async ({ canvas, userEvent }) => {
    const file = new File([new Uint8Array(1_048_577)], 'large.pdf');
    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), file);
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'large.pdf exceeds',
    );
  },
});

export const UnidentifiedLegacyDocument = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          documents: [
            {
              attachmentName: 'legacy.pdf',
              attachmentSize: '',
              attachmentCategory: 'Other',
            },
          ],
        },
      },
    },
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByText('legacy.pdf')).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Delete legacy.pdf' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, delete' }),
    );
    await expect(args.onDeleteFile).not.toHaveBeenCalled();
    await expect(canvas.getByText('legacy.pdf')).toBeVisible();
  },
});

export const NormalizesScalarFormValue = meta.story({
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: savedDocument } },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Browse files' }),
    ).toBeEnabled();
    await expect(canvas.queryByText('saved.pdf')).toBeNull();
  },
});

export const DocumentPreview = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          documents: [{ ...savedDocument, documentBytes: 'aGVsbG8=' }],
        },
      },
    },
  },
  play: async ({ canvas }) => {
    const fileLink = canvas.getByRole('link', { name: 'saved.pdf' });
    await expect(fileLink.getAttribute('href')).toMatch(/^blob:/u);
  },
});

export const CancelsDocumentDeletion = meta.story({
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Delete saved.pdf' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel' }),
    );
    await expect(canvas.getByText('saved.pdf')).toBeVisible();
    await waitFor(() =>
      expect(screen.queryByRole('button', { name: 'Yes, delete' })).toBeNull(),
    );
  },
});

export const DeleteFailure = meta.story({
  render: (args) => <AttachmentErrorHarness {...args} />,
  args: {
    onDeleteFile: fn(() => Promise.reject(new Error('Delete rejected'))),
  },
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Delete saved.pdf' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, delete' }),
    );
    await expect(args.onDeleteFile).toHaveBeenCalledWith('doc-1');
    await expect(args.setErrors).toHaveBeenCalled();
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'Delete rejected',
    );
    await expect(canvas.getByText('saved.pdf')).toBeVisible();
  },
});

export const SavesCategoryChanges = meta.story({
  args: {
    onCategoryUpdate: fn(() => Promise.resolve()),
  },
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvas, args }) => {
    await chooseCategory(
      canvas.getByRole('button', { name: 'Category' }),
      'Test Report',
    );
    await expect(args.onCategoryUpdate).toHaveBeenCalledWith(
      'doc-1',
      'Test Report',
    );
  },
});

export const RejectsCategoryChanges = meta.story({
  args: {
    onCategoryUpdate: fn(() => Promise.reject(new Error('Category rejected'))),
  },
  render: (args) => <AttachmentErrorHarness {...args} />,
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvas, args }) => {
    const category = canvas.getByRole('button', { name: 'Category' });
    await chooseCategory(category, 'Test Report');
    await expect(args.onCategoryUpdate).toHaveBeenCalledWith(
      'doc-1',
      'Test Report',
    );
    await expect(category).toHaveTextContent('Certificate');
    await expect(args.setErrors).toHaveBeenCalled();
    await expect(canvas.getByRole('alert')).toHaveTextContent('Could not save');
    await chooseCategory(category, 'Manuals');
    await waitFor(() => expect(category).toHaveTextContent('Certificate'));
    await expect(args.onCategoryUpdate).toHaveBeenCalledTimes(2);
    await expect(canvas.getAllByRole('alert')).toHaveLength(1);
  },
});

export const UnnamedDocumentCategoryFailure = meta.story({
  args: {
    onCategoryUpdate: fn(() => Promise.reject(new Error('Category rejected'))),
  },
  render: (args) => <AttachmentErrorHarness {...args} />,
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          documents: [{ id: 'doc-unnamed', attachmentCategory: 'Certificate' }],
        },
      },
    },
  },
  play: async ({ canvas }) => {
    const category = canvas.getByRole('button', { name: 'Category' });
    await chooseCategory(category, 'Test Report');
    await waitFor(() => expect(category).toHaveTextContent('Certificate'));
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'Could not save the category for .',
    );
  },
});

export const EarlierCategoryFailurePreservesLatestChoice = meta.story({
  args: {
    onCategoryUpdate: fn(() => Promise.resolve()),
  },
  render: (args) => <AttachmentErrorHarness {...args} />,
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvas, args }) => {
    const updateCategory = args.onCategoryUpdate;
    if (!updateCategory) {
      throw new Error('Category update handler is required for this story.');
    }
    let rejectFirstUpdate: ((reason: Error) => void) | undefined;
    mocked(updateCategory)
      .mockImplementationOnce(
        (_docId: string, _category: string) =>
          new Promise<void>((_resolve, reject) => {
            rejectFirstUpdate = (reason) => {
              reject(reason);
            };
          }),
      )
      .mockResolvedValueOnce(undefined);

    const category = canvas.getByRole('button', { name: 'Category' });
    await chooseCategory(category, 'Test Report');
    await chooseCategory(category, 'Manuals');
    await expect(updateCategory).toHaveBeenCalledTimes(2);
    await waitFor(() => expect(category).toHaveTextContent('Manuals'));

    if (!rejectFirstUpdate) {
      throw new Error('The first category update did not start.');
    }
    rejectFirstUpdate(new Error('Stale category save failed'));
    await waitFor(() =>
      expect(canvas.getByRole('alert')).toHaveTextContent('Could not save'),
    );
    await expect(category).toHaveTextContent('Manuals');
  },
});

export const CategoryChangeWithoutSaver = meta.story({
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvas }) => {
    const category = canvas.getByRole('button', { name: 'Category' });
    await chooseCategory(category, 'Test Report');
    await expect(category).toHaveTextContent('Test Report');
  },
});

export const CategoryStartsUnset = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          documents: [{ id: 'doc-unset', attachmentName: 'unset.pdf' }],
        },
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Category' }),
    ).toHaveTextContent('Select');
  },
});

export const UploadDisabled = meta.story({
  args: { disableUpload: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Browse files' }),
    ).toBeDisabled();
    await expect(canvas.getByTestId('drag-upload-documents')).toBeDisabled();
    await expect(canvas.getByTestId('drag-upload-documents')).toHaveAttribute(
      'title',
      'Drag files disabled',
    );
  },
});

export const SingleFileMode = meta.story({
  args: { allowMultiple: false },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByTestId('drag-upload-documents'),
    ).not.toHaveAttribute('multiple');
  },
});

export const LockedDocument = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          documents: [{ ...savedDocument, documentLocked: true }],
        },
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('saved.pdf')).toBeVisible();
    await expect(
      canvas.queryByRole('button', { name: 'Delete saved.pdf' }),
    ).toBeNull();
  },
});

export const RequiresCategoryAfterBlur = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          documents: [{ ...savedDocument, attachmentCategory: '' }],
        },
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const category = canvas.getByRole('button', { name: 'Category' });
    await userEvent.click(category);
    await userEvent.tab();
    await expect(
      canvas.getByText('Select a category that best describes this document.'),
    ).toBeVisible();
  },
});

export const DescribesSubmittedAttachmentError = meta.story({
  render: (args) => <AttachmentValidationHarness {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const browseButton = canvas.getByTestId('documents');

    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Submit with attachment error',
      }),
    );

    await waitFor(() =>
      expect(browseButton).toHaveAttribute(
        'aria-describedby',
        'documents-validation-msg',
      ),
    );
  },
});

export const UploadProgressActive = meta.story({
  args: {
    progress: {
      status: 'Uploading',
      percent: 50,
      completedFiles: 0,
      totalFiles: 1,
      files: [
        {
          fileName: 'uploading.pdf',
          status: 'Uploading',
          bytesUploaded: 512,
          totalBytes: 1024,
        },
      ],
    },
    handleCancelFile: fn(() => Promise.resolve()),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Cancel uploading uploading.pdf' }),
    );
    await expect(args.handleCancelFile).toHaveBeenCalledWith('uploading.pdf');
    await expect(canvas.getByText('Cancelling...')).toBeVisible();
  },
});

export const ProgressDefaults = meta.story({
  args: { progress: { completedFiles: 0, totalFiles: 0 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent(
      '0 / 0 files processed',
    );
  },
});

export const ProgressWithoutCancelHandler = meta.story({
  args: {
    progress: {
      status: 'Uploading',
      files: [
        {
          fileName: 'uploading.pdf',
          status: 'Uploading',
          bytesUploaded: 512,
          totalBytes: 1024,
        },
      ],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('uploading.pdf')).toBeVisible();
    await expect(
      canvas.queryByRole('button', { name: 'Cancel uploading uploading.pdf' }),
    ).toBeNull();
  },
});

export const CompletedProgressShowsAttachments = meta.story({
  args: { progress: { status: 'Completed' } },
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('saved.pdf')).toBeVisible();
    await expect(canvas.queryByText('0 / 0 files processed')).toBeNull();
  },
});

export const CompletedWithErrorsProgressShowsAttachments = meta.story({
  args: { progress: { status: 'CompletedWithErrors' } },
  parameters: {
    portal: {
      rhf: { defaultValues: { documents: [savedDocument] } },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('saved.pdf')).toBeVisible();
    await expect(canvas.queryByText('files processed')).toBeNull();
  },
});
