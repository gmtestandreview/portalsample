import type { ReactNode } from 'react';

export interface StandardPathwayFooterProps {
  /** Link text or elements displayed in the pathway footer. */
  linkDescription?: ReactNode;
}

export interface StandardBasePathwayProps extends StandardPathwayFooterProps {
  /** Heading displayed at the top of the pathway card. */
  title: ReactNode;
  /** Optional explanatory content shown beneath the heading. */
  bodyText?: ReactNode;
  /** Uses the digital identity footer treatment when true. */
  digitalIdentity?: boolean;
}

export interface StandardInternalPathwayProps extends StandardBasePathwayProps {
  /** Selects internal portal navigation for this pathway. */
  type: 'internal';
  /** Portal route opened when the pathway card is activated. */
  to: string;
}

export interface StandardExternalPathwayProps extends StandardBasePathwayProps {
  /** Selects external link behavior for this pathway. */
  type: 'external';
  /** External URL opened when the pathway card is activated. */
  linkHref: string;
  /** Link target, such as `_blank` to open the destination in a new tab. */
  target?: string;
}

export type StandardPathwayProps =
  | StandardInternalPathwayProps
  | StandardExternalPathwayProps;
