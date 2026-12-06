import type { FunctionComponent, PropsWithChildren } from 'react';
import {
  Button,
  Disclosure,
  DisclosureGroup,
  DisclosurePanel,
} from 'react-aria-components';
import { omitUndefined } from '../../utils/omitUndefined';
import type { CustomAccordionBodyProps, CustomAccordionProps } from './types';

/**
 * CustomAccordion Component
 *
 * A collapsible accordion container that manages multiple collapsible sections.
 * Groups React Aria disclosures with NMI-specific styling (wizard-accordion).
 *
 * Use this as a wrapper for CustomAccordionBody items.
 *
 * @param {CustomAccordionProps & PropsWithChildren} props - Component props
 * @param {string} [props.id] - Unique identifier for the accordion container
 * @param {string} [props.containerClassName] - Additional CSS classes for the wrapper div
 * @param {React.ReactNode} props.children - CustomAccordionBody items
 *
 * @example
 * <CustomAccordion id="main-accordion">
 *   <CustomAccordionBody eventKey="0" name="Section 1">
 *     Content goes here
 *   </CustomAccordionBody>
 *   <CustomAccordionBody eventKey="1" name="Section 2">
 *     More content
 *   </CustomAccordionBody>
 * </CustomAccordion>
 *
 * @returns {JSX.Element} Rendered accordion container
 */

export const CustomAccordion: FunctionComponent<CustomAccordionProps> = (
  props: Readonly<PropsWithChildren<CustomAccordionProps>>,
) => {
  const { id, containerClassName, children } = props;

  return (
    <div id={id} className={containerClassName ?? ''}>
      <DisclosureGroup
        className='accordion wizard-accordion'
        defaultExpandedKeys={['0']}
        allowsMultipleExpanded={false}
      >
        {children}
      </DisclosureGroup>
    </div>
  );
};

/**
 * CustomAccordionBody Component
 *
 * A collapsible accordion item/section containing a header and body.
 * Must be used within a CustomAccordion component.
 *
 * Supports multi-line headers with optional secondary and tertiary text
 * for displaying additional information or status.
 *
 * @param {CustomAccordionBodyProps & PropsWithChildren} props - Component props
 * @param {string} props.eventKey - Unique key for this accordion item (used for open/close state)
 * @param {string} props.name - Primary header text (required)
 * @param {React.ReactNode} [props.namePartTwo] - Secondary header line (optional)
 * @param {string} [props.namePartTwoClassName] - CSS classes for secondary text
 * @param {React.ReactNode} [props.namePartThree] - Tertiary header line (optional, truncated)
 * @param {string} [props.namePartThreeClassName] - CSS classes for tertiary text
 * @param {string} [props.id] - Unique identifier for the item header
 * @param {string} [props.className] - Additional CSS classes for the body content
 * @param {React.ReactNode} props.children - Body content (displayed when expanded)
 *
 * @example
 * // Basic accordion item
 * <CustomAccordionBody eventKey="0" name="Step 1: Enter Details">
 *   Form content here
 * </CustomAccordionBody>
 *
 * @example
 * // With multi-line header
 * <CustomAccordionBody
 *   eventKey="1"
 *   name="Organisation Details"
 *   namePartTwo="Required information"
 *   namePartTwoClassName="text-muted small"
 *   namePartThree="ABN: 00000000000"
 *   namePartThreeClassName="text-secondary"
 * >
 *   Form fields here
 * </CustomAccordionBody>
 *
 * @returns {JSX.Element} Rendered accordion item with header and body
 */

const AccordionTextLine = (
  props: Readonly<PropsWithChildren<{ className?: string }>>,
) => (
  <span className={`d-block ${props.className ?? ''}`}>{props.children}</span>
);

const AccordionHeaderText = (props: Readonly<CustomAccordionBodyProps>) => (
  <span className='d-block me-3 w-100 lh-lg'>
    <span className='d-block acd-title'>{props.name}</span>
    {props.namePartTwo ? (
      <AccordionTextLine className={props.namePartTwoClassName ?? ''}>
        {props.namePartTwo}
      </AccordionTextLine>
    ) : null}
    {props.namePartThree ? (
      <AccordionTextLine
        className={`fw-normal text-truncate pre-wrap ${props.namePartThreeClassName ?? ''}`}
      >
        {props.namePartThree}
      </AccordionTextLine>
    ) : null}
  </span>
);

const AccordionHeaderContent = (props: Readonly<CustomAccordionBodyProps>) => (
  <>
    <AccordionHeaderText {...props} />
    {props.nameRHS ? (
      <AccordionTextLine
        className={`ms-auto me-3 fw-normal ${props.nameRHSClassName ?? ''}`}
      >
        {props.nameRHS}
      </AccordionTextLine>
    ) : null}
  </>
);

const AccordionHeader = (
  props: Readonly<CustomAccordionBodyProps>,
  isExpanded: boolean,
) => (
  <h3 className='accordion-header'>
    <Button
      {...omitUndefined({ id: props.id })}
      slot='trigger'
      className={`accordion-button${isExpanded ? '' : ' collapsed'}`}
    >
      <AccordionHeaderContent {...props} />
    </Button>
  </h3>
);

const AccordionPanel = (
  props: Readonly<CustomAccordionBodyProps>,
  isExpanded: boolean,
) => (
  <DisclosurePanel className={`accordion-collapse${isExpanded ? ' show' : ''}`}>
    <div className={`accordion-body ${props.className ?? ''}`}>
      {props.children}
    </div>
  </DisclosurePanel>
);

export const CustomAccordionBody: FunctionComponent<
  CustomAccordionBodyProps
> = (props: Readonly<PropsWithChildren<CustomAccordionBodyProps>>) => (
  <Disclosure id={props.eventKey} className='accordion-item open'>
    {({ isExpanded }) => (
      <>
        {AccordionHeader(props, isExpanded)}
        {AccordionPanel(props, isExpanded)}
      </>
    )}
  </Disclosure>
);
