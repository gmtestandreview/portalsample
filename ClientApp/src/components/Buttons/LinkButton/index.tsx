import type React from 'react';
import type { AnchorHTMLAttributes, ComponentProps } from 'react';
import { Link as RouterLink } from 'react-router';
import { Link as AriaLink } from 'react-aria-components/Link';
import { getButtonClassName } from '../buttonClassName';
import { omitUndefined } from '../../../utils/omitUndefined';

type LinkButtonProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'className' | 'children'
> & {
  /** Visible link content. */
  children: React.ReactNode;
  /** Destination used when `as` is `Link`. */
  to?: string;
  /** Selects an anchor element or a React Router link. */
  as: 'a' | 'Link';
  /** Additional CSS classes applied to the link. */
  className?: string;
  /** URL used when `as` is `a`. */
  href?: string;
  /** Button-style CSS variant applied to the link. */
  variant?: string;
  /** Browsing context used for the linked document. */
  target?: React.HTMLAttributeAnchorTarget;
};

/**
 * Renders a link with button styling as either an anchor or React Router link.
 * Use `href` with `as='a'` or `to` with `as='Link'`.
 */
const LinkButton = (props: Readonly<LinkButtonProps>) => {
  const { target, variant, className, href, to, as, onClick, ...rest } = props;

  const hrefValue = as === 'a' ? href : to;
  const resolvedClassName = getButtonClassName(
    variant ?? 'nmi-primary',
    className,
  );
  const linkProps = rest as ComponentProps<typeof AriaLink>;
  const renderRouterLink: ComponentProps<typeof AriaLink>['render'] = (
    renderProps,
  ) => {
    if (!('href' in renderProps) || renderProps.href === undefined) {
      return <span {...renderProps} />;
    }

    return <RouterLink {...renderProps} to={renderProps.href} />;
  };

  return (
    <AriaLink
      {...linkProps}
      {...omitUndefined({
        href: hrefValue,
        target,
        onClick: onClick as ComponentProps<typeof AriaLink>['onClick'],
        render: as === 'Link' ? renderRouterLink : undefined,
      })}
      className={resolvedClassName}
    />
  );
};

export default LinkButton;
