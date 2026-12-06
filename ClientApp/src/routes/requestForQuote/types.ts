export interface RequestForQuoteStepProps {
  /** Stable identifier for the current request-for-quote wizard step. */
  id?: string;
  /** Form registration path for values owned by this step. */
  name?: string;
  [key: string]: unknown;
}

export type InstrumentAndRequestProps = RequestForQuoteStepProps;
export type OrganisationAndContactProps = RequestForQuoteStepProps;

export interface SummaryProps {
  /** Indicates that the request has already been submitted. */
  isSubmitted?: boolean;
  /** Form registration path used to read summary values. */
  name?: string;
  [key: string]: unknown;
}
