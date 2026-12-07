import type { ReactNode } from 'react';
import type { FormStepStatus } from '../../api/web-api-client';
import {
  type AttachmentDto,
  type FileParameter,
  type UploadProgress,
  type PatternApprovalDashboardDto,
  type ApplicationAndInstrumentStep,
  type LookupResponse,
  type InstrumentTypeContentDto,
  type PatternApprovalOrgAndContact,
  type SupportingDocumentsStep,
} from '../../api/web-api-client';
import { DashboardTab } from '../../components/SearchFilter/types';
import type { FormValues, Hideable } from '../../components/forms/types';
import type { InitialValue } from '../../types';

export interface TASummaryProps {
  /** Indicates that the type-approval application has been submitted. */
  isSubmitted?: boolean;
  /** Form registration path for the summary values. */
  name: string;
  /** Stable identifier used to associate the summary with its application. */
  id?: string;
}

export interface TAOrganisationAndContactProps {
  /** Renders organisation and contact values in read-only summary mode. */
  isSummary?: boolean | undefined;
  /** Form registration path for the organisation-and-contact section. */
  name: string;
}

export interface TAApplicationAndInstrumentProps {
  /** Renders application and instrument values in read-only summary mode. */
  isSummary?: boolean | undefined;
  /** Form registration path for the application-and-instrument section. */
  name: string;
}

export interface TASupportingDocumentsProps {
  /** Renders uploaded files and metadata in read-only summary mode. */
  isSummary: boolean;
  /** Form registration path for the supporting-document field. */
  name: string;
  /** Attachment operations used to upload and manage supporting documents. */
  attachment: AttachmentFunction;
  /** When omitted, uploads go through `attachment.onUploadFiles`. */
  onUploadAttachment?:
    | ((token: string, fileData: FileParameter[]) => Promise<AttachmentDto[]>)
    | undefined;
  /** Current upload progress shown beside files being transferred. */
  progress?: UploadProgress | undefined;
  /** Updates or clears the current upload-progress state. */
  setProgress?: React.Dispatch<
    React.SetStateAction<UploadProgress | undefined>
  >;
  /** Indicates that one or more files are currently uploading. */
  uploading?: boolean;
  /** Cancels an in-progress upload by file name. */
  handleCancelFile?: (fileName: string) => Promise<void>;
  /** Disables controls that would start a new file upload. */
  disableUpload?: boolean | undefined;
  /** Prevents changes to documents that have already been committed. */
  suppressDocChanges?: boolean;
  /** Additional upload errors to display with form and file errors. */
  externalErrors?: string[];
  /** Replaces the externally supplied upload-error messages. */
  setExternalErrors?: React.Dispatch<React.SetStateAction<string[]>>;
}
export interface AttachmentFunction {
  onUploadFiles: (files: File[]) => Promise<AttachmentDto[]>;
}

export enum FileStatus {
  Completed = 'Completed',
  Failed = 'Failed',
  Uploading = 'Uploading',
  Cancelled = 'Cancelled',
  Pending = 'Pending',
}

export enum ValidationMessages {
  RequiredDoc = 'Upload at least one supporting document before proceeding.',
  RequiredTag = 'Select a category that best describes this document.',
}

export class PatternApprovalDashboard implements PatternApprovalDashboardDto {
  filterStatusType?: string;

  filterYearType?: string;

  filterSortOrder?: string;

  filtersChanged?: boolean;

  filterCurrentPage?: number;

  filterActiveTab?: DashboardTab;

  filterSearchText?: string;

  constructor(init?: Partial<PatternApprovalDashboard>) {
    this.filterStatusType = init?.filterStatusType ?? 'allStatuses';
    this.filterYearType = init?.filterYearType ?? 'allYears';
    this.filterSortOrder = init?.filterSortOrder ?? 'descending';
    this.filtersChanged = init?.filtersChanged ?? false;
    this.filterCurrentPage = init?.filterCurrentPage ?? 1;
    this.filterActiveTab = init?.filterActiveTab ?? DashboardTab.Drafts;
    this.filterSearchText = init?.filterSearchText ?? '';
  }
}

export interface ApplicationAndInstrumentStepDto extends ApplicationAndInstrumentStep {
  certNameOptions?: LookupResponse[];
  instrumentCategoryLookup?: LookupResponse[];
  instrumentTypeLookup?: LookupResponse[];
  instrumentTypeContent?: InstrumentTypeContentDto[];
}

export interface RequestForPatternApprovalSummaryDto {
  referenceId?: string | undefined;
  previousPortalRefIdGUID?: string | undefined;
  previousPortalRefId?: string | undefined;
  acceptNMIP106?: boolean | undefined;
  acceptTermsAndConditions?: boolean | undefined;
  acceptDeclaration?: boolean | undefined;
  organisationAndContact?: PatternApprovalOrgAndContact | undefined;
  applicationAndInstrument?: ApplicationAndInstrumentStepDto | undefined;
  supportingDocuments?: SupportingDocumentsStep | undefined;
  formStepStatus?: FormStepStatus;
}

export interface SinglePageFormProps<T extends FormValues> {
  title: string;
  children?: ReactNode;
  location: string;
  initialValues: InitialValue<T>;
  loadStepValues: (
    abortSignal?: AbortSignal,
  ) => SinglePageFormValues<T> | Promise<SinglePageFormValues<T>>;
  hidingFields: Hideable<Partial<T>, Partial<T>> | undefined;
  isSummaryPage?: boolean;
}
export interface SinglePageFormValues<T extends FormValues> {
  formValues: InitialValue<T>;
}
