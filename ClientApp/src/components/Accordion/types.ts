import type { ReactNode } from 'react';

/**
 * types.ts
 *
 * Type definitions for the CustomAccordion and CustomAccordionBody components.
 * These interfaces define the props that can be passed to the accordion components, including identifiers, class names, and content.
 *
 * @module AccordionTypes
 * @author Greg M
 * @version 1.0.0
 * @since 2024-06-15
 *
 */

export interface CustomAccordionProps {
  /** ID applied to the accordion wrapper element. */
  id?: string;
  /** Additional CSS classes applied to the wrapper element. */
  containerClassName?: string;
  /** Accordion item elements rendered inside the wrapper. */
  children?: ReactNode;
}

export interface CustomAccordionBodyProps {
  /** ID applied to the accordion header. */
  id?: string;
  /** Primary text displayed in the accordion header. */
  name: string;
  /** Optional second line displayed below the primary header text. */
  namePartTwo?: ReactNode;
  /** Additional CSS classes applied to the second header line. */
  namePartTwoClassName?: string;
  /** Optional third line displayed below the primary header text. */
  namePartThree?: ReactNode;
  /** Additional CSS classes applied to the third header line. */
  namePartThreeClassName?: string;
  /** Optional content displayed on the right side of the accordion header. */
  nameRHS?: ReactNode;
  /** Additional CSS classes applied to the right-side header content. */
  nameRHSClassName?: string;
  /** Key used by the parent accordion to track this item's expanded state. */
  eventKey: string;
  /** Additional CSS classes applied to the accordion body. */
  className?: string;
  /** Content rendered when this accordion item is expanded. */
  children?: ReactNode;
}
