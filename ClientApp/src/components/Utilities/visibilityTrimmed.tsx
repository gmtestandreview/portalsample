import type React from 'react';

export interface VisibleProps {
  /** Content rendered only while the visibility condition is true. */
  children?: React.ReactNode;

  /** Controls whether the component's children are rendered. */
  isVisible: boolean;
}

/**
 * Conditionally renders its children based on the isVisible prop.
 * @param props VisibleProps
 * @returns jsx
 */
const VisibilityTrimmed = (props: VisibleProps) => {
  const { children } = props;

  return <>{props.isVisible && children}</>;
};

export default VisibilityTrimmed;
