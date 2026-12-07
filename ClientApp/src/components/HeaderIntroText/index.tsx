import type { ReactNode } from 'react';

export interface HeaderIntroTextProps {
  /** Introductory content shown beneath a page heading. */
  children: ReactNode;
  /** Additional CSS classes applied to the paragraph. */
  className?: string;
}

/** Renders introductory text for a page header. */
const HeaderIntroText = ({
  children,
  className = '', // default props
}: Readonly<HeaderIntroTextProps>) => (
  <p className={`header-intro-text ${className}`}>{children}</p>
);

export default HeaderIntroText;
