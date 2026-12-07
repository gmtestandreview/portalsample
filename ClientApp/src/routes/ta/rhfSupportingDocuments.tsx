import { AlertError } from '../../components/Alert';
import { useEffect, useState, useRef } from 'react';
import { useMsal } from '@azure/msal-react';
import { useParams } from 'react-router';
import { useFormContext, useWatch } from 'react-hook-form';
import { type TASupportingDocumentsProps, ValidationMessages } from './types';
import {
  getFailedFileErrors,
  handleAlertScroll,
} from './supportingDocumentsHelpers';
import {
  type AttachmentDto,
  type FileParameter,
  PatternApprovalRequiredValues,
  RequestForPatternApprovalClient,
  type SupportingDocumentsStep,
} from '../../api/web-api-client';
import { HttpStatusCode } from '../../types';
import { silentRequestFor } from '../../authentication/silentRequest';
import useAccountContext, {
  useAccountDispatch,
} from '../../authentication/hooks';
import { setDashboardNotification } from '../../storage/notification';
import { NotificationSeverity } from '../../storage/types';
import RhfAttachment from '../../components/Inputs/RhfAttachment';
import InstrumentInfoPanel from './instrumentInfoPanel';
import { getIn } from '../../components/forms/formPath';
import { omitUndefined } from '../../utils/omitUndefined';

const requiredDocMessage: string = ValidationMessages.RequiredDoc;
const requiredTagMessage: string = ValidationMessages.RequiredTag;

interface UploadProblemDetails {
  status?: number;
  title?: string;
  errors?: Record<string, string[]>;
}

const ALLOWED_FILE_TYPES =
  '.pdf, .doc, .docx, .xls, .xlsx, .jpg, .jpeg, .png, .txt, .rtf, .odt, .gif, .csv';
const emptyExternalErrors: string[] = [];

/**
 * React Hook Form counterpart of `SupportingDocuments`. Same props and upload
 * behavior, but it reads the form through `useFormContext`, so it must render
 * inside a `FormProvider`.
 */
const RhfSupportingDocuments = (
  props: Readonly<
    TASupportingDocumentsProps & {
      /** Reports whether a document deletion completed successfully. */
      onDeleteSuccess?: (success: boolean) => void;
    }
  >,
) => {
  const { accounts, instance } = useMsal();
  const [noThirdPartyAccess, setNoThirdPartyAccess] = useState(false);
  const accountContext = useAccountContext();
  const accountDispatch = useAccountDispatch();
  const { id } = useParams();
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const {
    formState: { errors: formErrors, submitCount },
    clearErrors,
  } = useFormContext<SupportingDocumentsStep>();
  const formData = useWatch<SupportingDocumentsStep>();

  const {
    attachment,
    onUploadAttachment,
    isSummary,
    name,
    progress,
    setProgress,
    uploading,
    handleCancelFile,
    onDeleteSuccess,
    disableUpload,
    suppressDocChanges,
    externalErrors = emptyExternalErrors,
    setExternalErrors,
  } = props;

  // Filter out upload errors that are handled by form validation
  const filteredUploadErrors = uploadErrors.filter(
    (err) => err !== requiredDocMessage && err !== requiredTagMessage,
  );

  const fieldError: unknown = getIn(formErrors, name);
  const validationMessage =
    typeof fieldError === 'object' &&
    fieldError !== null &&
    'message' in fieldError
      ? fieldError.message
      : undefined;
  const formFieldErrors =
    typeof validationMessage === 'string' ? [validationMessage] : [];
  const fileErrors = getFailedFileErrors(progress);
  const errors = Array.from(
    new Set([
      ...filteredUploadErrors,
      ...formFieldErrors,
      ...fileErrors,
      ...externalErrors,
    ]),
  );

  // Only allow handleAlertScroll to run once
  const hasScrolledRef = useRef(false);
  useEffect(() => {
    if (
      !hasScrolledRef.current &&
      errors.includes(ValidationMessages.RequiredDoc)
    ) {
      handleAlertScroll();
      hasScrolledRef.current = true;
    }
  }, [errors]);

  useEffect(
    () => () => {
      if (!uploading) {
        setProgress?.(undefined);
      }
    },
    [setProgress, uploading],
  );

  const uploadAttachment = async (
    files: File[],
    uploadFunc: (
      token: string,
      fileData: FileParameter[],
    ) => Promise<AttachmentDto[]>,
  ) => {
    if (files.length === 0) {
      throw new Error('No file to upload');
    }

    clearErrors();
    setExternalErrors?.([]);

    const tokenResult = await instance.acquireTokenSilent(
      silentRequestFor(accounts[0]),
    );

    const fileDataArray: FileParameter[] = files.map((file) => ({
      data: file,
      fileName: file.name,
    }));

    let result: AttachmentDto[] = [];
    try {
      // Call uploadFunc ONCE with all files
      result = await uploadFunc(tokenResult.accessToken, fileDataArray);
      return result;
    } catch (error: unknown) {
      const uploadServerError = error as UploadProblemDetails;
      if (
        uploadServerError.status === HttpStatusCode.Forbidden &&
        uploadServerError.title?.includes('No third-party access')
      ) {
        setNoThirdPartyAccess(true);
      } else if (uploadServerError.errors) {
        // If server returns error messages, set as upload errors (strings only)
        const flatErrors = Object.values(uploadServerError.errors).flat();
        setUploadErrors(
          flatErrors.filter((e): e is string => typeof e === 'string'),
        );
      } else if (uploadServerError.title) {
        setUploadErrors([uploadServerError.title]);
      }
    }
    return result;
  };

  const onUpload = onUploadAttachment
    ? (files: File[]) => uploadAttachment(files, onUploadAttachment)
    : attachment.onUploadFiles;

  if (noThirdPartyAccess) {
    setDashboardNotification({
      message: `You no longer have access to the records
          for ${accountContext?.details?.targetOrganisation?.targetOrganisationName ?? ''}
          . Your changes have not been saved.`,
      severity: NotificationSeverity.Error,
    });
    accountDispatch?.setTargetOrganisation(
      accountContext?.details?.abn ?? '',
      accountContext?.details?.organisation ?? '',
    );
  }

  const onDeleteAttachment = async (docId: string) => {
    const client = new RequestForPatternApprovalClient();
    const tokenResult = await instance.acquireTokenSilent(
      silentRequestFor(accounts[0]),
    );

    client.setAuthToken(tokenResult.accessToken);
    await client.deleteDocument(id, docId);
    if (onDeleteSuccess) onDeleteSuccess(true);
  };

  const onCategoryUpdate = async (docId: string, category: string) => {
    if (!id || !category) return;
    const client = new RequestForPatternApprovalClient();
    const tokenResult = await instance.acquireTokenSilent(
      silentRequestFor(accounts[0]),
    );
    client.setAuthToken(tokenResult.accessToken);
    await client.updateCategory(id, docId, category);
  };

  const renderInstrumentInfoPanel = () => {
    const instrumentCategoryId = formData.form?.instrumentCategory;
    const instrumentTypeId = formData.form?.instrumentType;
    const patternApprovalType = formData.form?.patternApprovalType;
    const isVisibilityApplicationType =
      patternApprovalType === PatternApprovalRequiredValues.NewCertificate;
    return (
      isVisibilityApplicationType &&
      instrumentCategoryId &&
      instrumentTypeId && (
        <InstrumentInfoPanel
          name='InstrumentInfo'
          selectedInstrumentCategoryId={instrumentCategoryId}
          selectedInstrumentTypeId={instrumentTypeId}
          isNewCustomer
        />
      )
    );
  };

  const onlyHasCategoryError =
    errors.length === 1 &&
    errors[0] === ValidationMessages.RequiredTag &&
    submitCount === 0;

  return (
    <>
      {!onlyHasCategoryError && errors.length > 0 && (
        <AlertError className='d-flex' id='form-error-summary-custom'>
          <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
            <div className='bgCircle me-3'>
              <i className='icon-warning' aria-hidden='true' />
            </div>
          </div>
          <div>
            <span className='text-danger fw-bold'>
              <ul className='mb-0'>
                {errors.map((err, idx) => {
                  // Only show the 'documents' error if submitCount is 0
                  if (err === requiredTagMessage && submitCount === 0) {
                    return null;
                  }
                  return <li key={`err${idx.toString()}`}>{err}</li>;
                })}
              </ul>
            </span>
          </div>
        </AlertError>
      )}
      {!isSummary
        ? // TO DO - This should be a component based on p2 Instrument Category and Type
          renderInstrumentInfoPanel()
        : null}

      <div className='row mb-4'>
        <div className='col'>
          {!suppressDocChanges ? (
            <p>
              After your application has been submitted and assigned to a
              Pattern Approval Engineer, you may be asked to provide additional
              documents.
            </p>
          ) : (
            <p>
              You can use this section to upload additional documents or view
              documents provided by NMI. Documents cannot be changed once
              committed.
            </p>
          )}
        </div>
      </div>

      <div className='row mb-4'>
        <h2 className={isSummary ? 'h4 my-3' : 'h4 mb-0'}>
          {!isSummary ? 'Upload one or more' : 'Uploaded'}
          {' supporting documents'}
        </h2>
      </div>
      <div className='row'>
        <div className='col'>
          <RhfAttachment
            name={name}
            label='Drag and drop files here or'
            ariaLabel='click browse files to choose uploads'
            allowedTypes={ALLOWED_FILE_TYPES}
            inlineHelp=''
            allowMultiple
            className='drag-and-drop-target'
            isSummary={isSummary}
            maxFiles={50}
            maxSizeInMB={25}
            onUploadFiles={onUpload}
            onDeleteFile={onDeleteAttachment}
            setErrors={setUploadErrors}
            {...omitUndefined({
              progress,
              handleCancelFile,
              onCategoryUpdate,
              disableUpload,
            })}
          />
        </div>
      </div>
    </>
  );
};

export default RhfSupportingDocuments;
