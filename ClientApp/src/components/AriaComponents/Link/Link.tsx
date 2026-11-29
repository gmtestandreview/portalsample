'use client';
import { Link as RACLink, type LinkProps } from 'react-aria-components/Link';
import './Link.css';

/** Renders a link with React Aria interaction and accessibility behavior. */
export const Link = (props: Readonly<LinkProps>) => {
  return <RACLink {...props} />;
};
