import type { ReactNode } from 'react';

/**
 * BodyText Component
 *
 * A simple component for rendering body text with optional custom styling.
 * Provides a consistent structure for body text elements and allows for additional CSS classes to be applied via the `className` prop.
 *
 * @param {BodyTextProps} props - Component props
 * @returns {JSX.Element} Rendered body text
 *
 */

export interface BodyTextProps {
  /** Text or elements rendered as the paragraph's body copy. */
  children: ReactNode;
  /** Additional CSS classes applied to the paragraph. */
  className?: string;
}

/** Renders body copy as a paragraph with optional additional styling. */
const BodyText = ({
  children,
  className = '', // default props
}: Readonly<BodyTextProps>) => (
  <p className={`body-text ${className}`}>{children}</p>
);

export default BodyText;
