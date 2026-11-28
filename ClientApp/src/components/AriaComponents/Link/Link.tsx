'use client';
import { Link as RACLink, type LinkProps } from 'react-aria-components/Link';
import './Link.css';

export const Link = (props: Readonly<LinkProps>) => {
  return <RACLink {...props} />;
};
