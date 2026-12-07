import type { Dispatch, SetStateAction } from 'react';
import type { AttachmentDto, FileProgress } from '../../../api/web-api-client';

export interface UploadProgress {
  /** Current upload status; completed statuses hide the progress panel. */
  status?: string;
  /** Overall upload completion percentage. */
  percent?: number;
  /** Number of files processed so far. */
  completedFiles?: number;
  /** Total number of files in the upload operation. */
  totalFiles?: number;
  /** Per-file upload progress shown while processing is active. */
  files?: FileProgress[];
}

export interface AttachmentProps {
  /** Base id used to associate the file picker and browse button with this field. */
  id?: string;
  /** React Hook Form name whose value is the attachment list. */
  name: string;
  /** Visible prompt shown above the file picker. */
  label?: string;
  /** Accessible name applied to the visible prompt. */
  ariaLabel?: string;
  /** Browse button text and file picker title. */
  buttonTitle?: string;
  /** Allows selecting multiple files in one picker operation. */
  allowMultiple?: boolean;
  /** Maximum number of files accepted in a single selection. */
  maxFiles: number;
  /** Comma-separated accepted file extensions used by the picker and filename validator. */
  allowedTypes: string;
  /** Maximum allowed size for each file, in megabytes. */
  maxSizeInMB: number;
  /** Help text displayed with the file picker. */
  inlineHelp?: string;
  /** Shows the uploaded file list without upload or delete controls. */
  isSummary?: boolean;
  /** Additional class name applied to the outer field container. */
  containerClassName?: string;
  /** Additional class name applied to the drag-and-drop target. */
  className?: string;
  /** Disables the file picker and browse button. */
  disableUpload?: boolean;
  /** Current upload progress and per-file status. */
  progress?: UploadProgress;
  /** State setter used to report validation and upload errors. */
  setErrors: Dispatch<SetStateAction<string[]>>;
  /** Uploads the accepted files and returns their saved attachment records. */
  onUploadFiles: (files: File[]) => Promise<AttachmentDto | AttachmentDto[]>;
  /** Deletes a saved attachment by its document id. */
  onDeleteFile: (docId: string) => Promise<void>;
  /** Cancels an active or pending upload identified by its file name. */
  handleCancelFile?: (fileName: string) => Promise<void>;
  /** Saves the selected category for a saved attachment. */
  onCategoryUpdate?: (docId: string, category: string) => Promise<void>;
}
