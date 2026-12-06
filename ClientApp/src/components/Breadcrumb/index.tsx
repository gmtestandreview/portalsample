import type { ComponentProps } from 'react';
import { Link as RouterLink } from 'react-router';
import {
  Breadcrumb as AriaBreadcrumb,
  Breadcrumbs as AriaBreadcrumbs,
} from 'react-aria-components/Breadcrumbs';
import { Link as AriaLink } from 'react-aria-components/Link';

export interface CustomBreadcrumbItem {
  to?: string;
  text: string;
}

export interface CustomBreadcrumbProps {
  /** Ordered breadcrumb items; the current page is the final item without `to`. */
  breadcrumbs: CustomBreadcrumbItem[];
  /** Additional CSS classes applied to the breadcrumb navigation container. */
  containerClassName?: string;
  /** Accessible label announced for the breadcrumb navigation landmark. */
  ariaLabel?: string;
}

/** Every item before the current page must be a link, so it needs a destination. */
const renderLink = ({ to, text }: CustomBreadcrumbItem) => {
  if (!to) {
    throw new Error(
      `Breadcrumb item "${text}" must include "to" because it is not the current page.`,
    );
  }

  return (
    <AriaLink
      href={to}
      render={(props) => (
        // `href` is always supplied above, so React Aria renders the anchor variant.
        <RouterLink {...(props as ComponentProps<'a'>)} to={to} />
      )}
    >
      {text}
    </AriaLink>
  );
};

/**
 * CustomBreadcrumb Component
 *
 * A breadcrumb navigation component that uses ARIA attributes for accessibility.
 * It displays a list of breadcrumb items, where each item can be a link or the current page.
 * provides a consistent structure for breadcrumb navigation and ensures proper ARIA roles and properties are applied.
 *
 * @param {CustomBreadcrumbProps} props - Component props
 * @returns {JSX.Element | null} Rendered breadcrumb navigation or null if no breadcrumbs are provided
 *
 */
const CustomBreadcrumb = ({
  breadcrumbs,
  containerClassName = '',
  ariaLabel = 'Breadcrumb',
}: Readonly<CustomBreadcrumbProps>) => {
  if (breadcrumbs.length === 0) {
    return null;
  }

  return (
    <nav aria-label={ariaLabel} className={containerClassName}>
      <AriaBreadcrumbs className='breadcrumb custom-breadcrumb py-2'>
        {breadcrumbs.map((breadcrumbItem, index) => {
          const isLastItem = index === breadcrumbs.length - 1;
          const key = `${breadcrumbItem.to ?? 'current'}-${breadcrumbItem.text}-${index}`;

          return (
            <AriaBreadcrumb
              key={key}
              className={[
                'breadcrumb-item',
                'custom-breadcrumb__item',
                isLastItem
                  ? 'custom-breadcrumb__item--current active'
                  : 'custom-breadcrumb__item--link with-link',
              ].join(' ')}
            >
              {isLastItem ? (
                <span aria-current='page'>{breadcrumbItem.text}</span>
              ) : (
                renderLink(breadcrumbItem)
              )}
            </AriaBreadcrumb>
          );
        })}
      </AriaBreadcrumbs>
    </nav>
  );
};

export default CustomBreadcrumb;
