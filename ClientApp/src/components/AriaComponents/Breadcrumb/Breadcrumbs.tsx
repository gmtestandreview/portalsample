'use client';
import {
  Breadcrumbs as RACBreadcrumbs,
  type BreadcrumbsProps,
  Breadcrumb as RACBreadcrumb,
  type BreadcrumbProps,
  type LinkProps,
  Link,
} from 'react-aria-components/Breadcrumbs';
import { ChevronRight } from '../NmiIcon';
import './Breadcrumbs.css';

/** Presents the current location as a navigable breadcrumb trail. */
export const Breadcrumbs = <T,>(props: Readonly<BreadcrumbsProps<T>>) => {
  return <RACBreadcrumbs {...props} />;
};

export const Breadcrumb = (
  props: Readonly<BreadcrumbProps & Omit<LinkProps, 'className'>>,
) => {
  return (
    <RACBreadcrumb {...props}>
      {({ isCurrent }) => (
        <>
          <Link {...props} />
          {!isCurrent && <ChevronRight size={14} />}
        </>
      )}
    </RACBreadcrumb>
  );
};
