export interface SteppedNavigationStep {
  title: string;
  path?: string;
  completed?: boolean;
}

export interface SteppedNavigationProps {
  /** Zero-based index of the active step in `steps`. */
  activeStep: number;
  /** Ordered steps shown in the navigation, including their labels and routes. */
  steps: SteppedNavigationStep[];
  /** Optional id applied to the navigation element. */
  id?: string;
  /** Enables step links when users may navigate between steps directly. */
  interactive?: boolean;
}
