import type { ReactNode } from 'react';

export interface HeaderIntroTextProps {
  children: ReactNode;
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
