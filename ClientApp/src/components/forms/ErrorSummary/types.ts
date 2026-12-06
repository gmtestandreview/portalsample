import type { ReactNode } from 'react';
import type {
  ProblemDetails,
  ValidationProblemDetails,
} from '../../../api/web-api-client';

export interface ErrorSummaryProps {
  /** Renders field errors without links to their associated controls. */
  disableLinkedError?: boolean;
  /** Server-provided problem details included in the summary. */
  serverErrors?: ProblemDetails | ValidationProblemDetails;
  /** Removes this leading text from field names shown in linked errors. */
  prefixToRemove?: string;
  /** Marks the response as a web application firewall violation. */
  isWafViolation?: boolean;
  /** Additional content rendered within the error summary. */
  children?: ReactNode;
  /** Omits the summary even when the form currently has validation errors. */
  suppressErrorSummary?: boolean;
}

export interface FormikErrorSummaryProps {
  disableLinkedError?: boolean;
  suppressErrorSummary?: boolean;
}
