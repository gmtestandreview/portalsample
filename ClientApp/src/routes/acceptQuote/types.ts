import type { SummaryAndAcceptStep } from '../../api/web-api-client';
import type { Hideable } from '../../components/forms/types';

export interface AcceptQuoteStepProps {
  /** Stable identifier for the current wizard step and its form fields. */
  id?: string | undefined;
  /** Form registration path for values owned by this step. */
  name?: string | undefined;
  /** Renders this step's values as a read-only summary. */
  isSummary?: boolean | undefined;
  /** Quote request identifier used to load or submit the accepted quote. */
  cRMQuoteRequestId?: string | undefined;
  /** Indicates that quote acceptance has already been submitted. */
  isSubmitted?: boolean;
  /** Values collected by the quote acceptance flow for the summary. */
  summaryValues?: SummaryAndAcceptStep;
  /** Field visibility rules applied when rendering the summary. */
  summaryHidden?: Hideable<
    Partial<SummaryAndAcceptStep>,
    Partial<SummaryAndAcceptStep>
  >;
  [key: string]: unknown;
}

export type DeliveryAndReturnProps = AcceptQuoteStepProps;
export type PaymentDetailsProps = AcceptQuoteStepProps;
export type QuotationSummaryProps = AcceptQuoteStepProps;
export type ReportRecipientProps = AcceptQuoteStepProps;
export type SummaryAndAcceptProps = AcceptQuoteStepProps;
