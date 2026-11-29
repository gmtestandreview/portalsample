'use client';
import { Button } from 'react-aria-components/Button';
import {
  Disclosure as AriaDisclosure,
  DisclosurePanel as AriaDisclosurePanel,
  type DisclosureProps,
  type DisclosurePanelProps,
  type HeadingProps,
} from 'react-aria-components/Disclosure';
import { Heading } from '../Content/Content';
import { ChevronRight } from '../NmiIcon';
import './Disclosure.css';

/** Renders content that can be expanded or collapsed by the user. */
export const Disclosure = (props: Readonly<DisclosureProps>) => {
  return <AriaDisclosure {...props} />;
};

export const DisclosureHeader = ({
  children,
  ...props
}: Readonly<HeadingProps>) => {
  return (
    <Heading {...props}>
      <Button slot='trigger' className='disclosure-button'>
        <ChevronRight size={16} />
        <span>{children}</span>
      </Button>
    </Heading>
  );
};

export const DisclosurePanel = (props: Readonly<DisclosurePanelProps>) => {
  return (
    <AriaDisclosurePanel {...props}>
      <div>{props.children}</div>
    </AriaDisclosurePanel>
  );
};
