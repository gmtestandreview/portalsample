import { useRef, useState } from 'react';
import { useController } from 'react-hook-form';
import {
  DropZone,
  FieldError,
  FileTrigger,
  Label,
  Text,
  TextField,
} from 'react-aria-components';
import type {
  AttachmentDto,
  ProblemDetails,
} from '../../../api/web-api-client';
import { formatBytes } from '../../../utils';
import BlockUISpinner from '../../BlockUISpinner';
import type { AttachmentProps } from './types';
import RhfAttachmentItem from './RhfAttachmentItem';
import SecondaryButton from '../../Buttons/SecondaryButton';
import ProgressBar from '../../Progress/ProgressBar';
import ProgressFileList from '../../Progress/ProgressFileList';
import { omitUndefined } from '../../../utils/omitUndefined';

const isAllowedFile = (file: File, allowedTypes: string[]) =>
  file.name.includes('.') &&
  allowedTypes.includes(`.${String(file.name.split('.').pop())}`);

/** Returns one message per disallowed file, plus one if too many files were chosen. */
const getUploadValidationErrors = (
  files: File[],
  allowedTypes: string[],
  maxFiles: number,
): string[] => {
  const typeError =
    `${files.length > 1 ? 'Files' : 'File'} must be` +
    ` ${allowedTypes.length > 1 ? 'one of the following types' : 'of the following type'}:` +
    ` ${allowedTypes.join(', ')}`;
  const errors = files
    .filter((file) => !isAllowedFile(file, allowedTypes))
    .map(() => typeError);

  if (files.length > maxFiles) {
    errors.push(
      `The files selected have not been uploaded as you have selected more files than the maximum number allowed - (${maxFiles}).`,
    );
  }
  return errors;
};

const isAttachmentDto = (value: unknown): value is AttachmentDto =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * React Hook Form counterpart of `AttachmentNew`. It reads the attachment list
 * through `useController`, so it must render inside a `FormProvider`. The
 * field always holds a list, even when only one file is allowed.
 */
const RhfAttachment = (props: Readonly<AttachmentProps>) => {
  const {
    id,
    name,
    allowMultiple,
    maxFiles,
    allowedTypes,
    maxSizeInMB,
    inlineHelp,
    isSummary,
    label,
    ariaLabel,
    buttonTitle,
    containerClassName,
    className = '',
    onUploadFiles,
    onDeleteFile,
    progress,
    handleCancelFile,
    setErrors,
    onCategoryUpdate,
    disableUpload,
  } = props;

  const { field, fieldState, formState } = useController({
    name,
    defaultValue: [],
  });
  const value: unknown = field.value;
  // A form may hand us a bare object or null; normalise once so every reader
  // below, and each item's `name.index.category` path, sees a list.
  const attachments: AttachmentDto[] = Array.isArray(value)
    ? value.filter(isAttachmentDto)
    : [];
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const unidentifiedAttachmentKeysRef = useRef(
    new WeakMap<AttachmentDto, string>(),
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  const showFieldError =
    (fieldState.isTouched || formState.isSubmitted) && !!fieldState.error;

  const addErrors = (messages: string[]) => {
    setErrors((newErrors) => [...newErrors, ...messages]);
  };

  // Repeated failures for one document would otherwise list the same line twice.
  const onCategoryError = (message: string) => {
    setErrors((current) =>
      current.includes(message) ? current : [...current, message],
    );
  };

  const uploadFiles = async (files: File[]) => {
    const result = await onUploadFiles(files);
    const uploadedAttachments: AttachmentDto[] = Array.isArray(result)
      ? result
      : [result];
    field.onChange(uploadedAttachments);
  };

  const uploadSelectedFiles = async (files: File[]) => {
    const oversizeFiles = files.filter((file) => file.size > maxSizeInBytes);
    addErrors(
      oversizeFiles.map(
        (file) =>
          `Upload failed: ${file.name} exceeds the ${formatBytes(maxSizeInBytes)} limit.`,
      ),
    );

    if (files.length === 1) {
      if (oversizeFiles.length === 0) {
        await uploadFiles(files);
      }
      return;
    }

    await uploadFiles(files.filter((file) => file.size <= maxSizeInBytes));
  };

  const processSelectedFiles = async (files: File[]) => {
    setErrors([]);
    setIsUploading(true);
    const allowedTypeList = allowedTypes.split(',').map((type) => type.trim());
    const validationErrors = getUploadValidationErrors(
      files,
      allowedTypeList,
      maxFiles,
    );

    try {
      if (validationErrors.length > 0) {
        addErrors(validationErrors);
      } else {
        await uploadSelectedFiles(files);
      }
    } catch (error_) {
      const problemDetails = error_ as ProblemDetails;
      addErrors(
        Object.values(
          (problemDetails['errors'] as Record<string, string[]> | undefined) ??
            {},
        ).flat(),
      );
    } finally {
      setIsUploading(false);
    }
  };

  const onFileTriggerSelect = (files: FileList | null) => {
    if (files) void processSelectedFiles(Array.from(files));
  };

  const onConfirmDeleteFile = async (attachment: AttachmentDto) => {
    setErrors([]);
    setIsDeleting(true);
    try {
      if (attachment.id) {
        await onDeleteFile(attachment.id);
        field.onChange(
          attachments.filter(
            (item: AttachmentDto) => item.id !== attachment.id,
          ),
        );
      }
    } catch (error_) {
      setErrors((newErrors) => [...newErrors, String(error_)]);
    }
    setIsDeleting(false);
  };

  const renderAttachments = () =>
    attachments.map((attachment, i) => {
      let attachmentKey =
        attachment.id ?? unidentifiedAttachmentKeysRef.current.get(attachment);
      if (attachmentKey === undefined) {
        attachmentKey = globalThis.crypto.randomUUID();
        unidentifiedAttachmentKeysRef.current.set(attachment, attachmentKey);
      }
      return (
        <RhfAttachmentItem
          key={attachmentKey}
          attachment={attachment}
          {...omitUndefined({ onCategoryUpdate })}
          onCategoryError={onCategoryError}
          name={name}
          index={i}
          canRemove={!isSummary && !attachment.documentLocked}
          cancelButtonId={`cancel-button-${attachment.id ?? ''}`}
          onRemoveItem={onConfirmDeleteFile}
          isSummary={isSummary === true || !!attachment.documentLocked}
        />
      );
    });

  if (isSummary) {
    return attachments.length > 0 ? (
      <div className='attachments-summary'>{renderAttachments()}</div>
    ) : (
      <span>No details added</span>
    );
  }

  const controlId = id ?? name;

  return (
    <>
      <div
        className={`form-field-container position-relative ${containerClassName ?? ''}`}
        aria-busy={isUploading || isDeleting}
      >
        {isDeleting && (
          <BlockUISpinner>
            <p>Deleting...</p>
          </BlockUISpinner>
        )}

        <TextField validationBehavior='aria' isInvalid={showFieldError}>
          <Label className='mb-0 text-center'>{label}</Label>
          <Text
            slot='description'
            id={`help-${controlId}`}
            className='contextual-help form-text text-center'
          >
            {inlineHelp}
          </Text>
          <FieldError
            id={`${controlId}-validation-msg`}
            className='nmi-validation-message form-validation-message'
          >
            {showFieldError ? fieldState.error?.message : undefined}
          </FieldError>
        </TextField>
        <DropZone
          data-testid={`drop-zone-${controlId}`}
          className={`react-aria-DropZone position-relative text-center mb-3 p-4 ${className}`}
          {...omitUndefined({ 'aria-label': ariaLabel ?? label })}
          aria-describedby={
            showFieldError ? `${controlId}-validation-msg` : `help-${controlId}`
          }
          {...omitUndefined({ isDisabled: disableUpload })}
          getDropOperation={(_, operations) =>
            !disableUpload && operations.includes('copy') ? 'copy' : 'cancel'
          }
          onDrop={(event) => {
            const fileItems = event.items.filter(
              (item) => item.kind === 'file',
            );
            void Promise.all(fileItems.map((item) => item.getFile()))
              .then(processSelectedFiles)
              .catch((error_: unknown) => {
                addErrors([String(error_)]);
              });
          }}
        >
          <span className='d-block text-center'>
            <i className='icon-file fs-1' aria-hidden='true' />
          </span>
          <FileTrigger
            ref={inputRef}
            data-testid={`drag-upload-${controlId}`}
            {...omitUndefined({ 'aria-label': ariaLabel ?? label })}
            acceptedFileTypes={allowedTypes
              .split(',')
              .map((type) => type.trim())}
            allowsMultiple={allowMultiple === true}
            onSelect={onFileTriggerSelect}
          >
            <SecondaryButton
              type='button'
              {...omitUndefined({ disabled: disableUpload })}
              id={controlId}
              name={name}
              data-testid={controlId}
              className='d-flex d-md-inline-block gap-2 position-relative btn btn-nmi-secondary flex-grow-1 mx-auto mb-2'
              title={
                disableUpload
                  ? 'Drag files disabled'
                  : (buttonTitle ?? 'Drag files here')
              }
              aria-invalid={showFieldError || undefined}
              aria-describedby={
                showFieldError
                  ? `${controlId}-validation-msg`
                  : `help-${controlId}`
              }
            >
              {buttonTitle ?? 'Browse files'}
            </SecondaryButton>
          </FileTrigger>
          <div>
            <p className='small'>
              <span className='text-right'>
                <strong>{'Maximum size for each file: '}</strong>
                {maxSizeInMB}
                MB each
              </span>
              <br />
              <span>
                <strong>{'Accepted file types: '}</strong>
                <span>{allowedTypes}</span>
              </span>
            </p>
          </div>
        </DropZone>
      </div>
      {isUploading && (
        <div
          className='d-flex justify-content-center align-items-center my-3'
          role='status'
          aria-live='polite'
        >
          <span className='spinner-border spinner-border-sm text-primary' />
          <span className='ms-2'>Loading...</span>
        </div>
      )}
      {progress &&
      progress.status !== 'Completed' &&
      progress.status !== 'CompletedWithErrors' ? (
        <div role='status' aria-live='polite'>
          <ProgressBar
            percent={progress.percent ?? 0}
            status={progress.status ?? ''}
          />
          <p
            className='mt-2 attachment-status-spacing ms-1 text-muted small'
            role='status'
          >
            {progress.completedFiles}
            {' / '}
            {progress.totalFiles}
            {' files processed'}
          </p>
          <ProgressFileList
            files={progress.files ?? []}
            {...omitUndefined({ onCancelFile: handleCancelFile })}
          />
        </div>
      ) : (
        attachments.length > 0 && (
          <div className='attachment-list-spacing'>
            <h3 className='h4 mb-1'>
              {attachments.length}
              {' files uploaded'}
            </h3>
            <p className='h6 mb-3'>
              Select a category to classify each document
            </p>
            <div id='file-upload-attachments'>{renderAttachments()}</div>
          </div>
        )
      )}
    </>
  );
};

export default RhfAttachment;
