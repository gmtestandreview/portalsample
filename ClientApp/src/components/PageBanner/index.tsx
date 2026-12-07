import type { ReactNode } from 'react';
import CustomBreadcrumb from '../Breadcrumb';
import type { CustomBreadcrumbItem } from '../Breadcrumb';
import HeaderIntroText from '../HeaderIntroText';

export interface PageBannerProps {
  /** Rendered once per page as the `h1` route-change and skip-link focus target. */
  title: ReactNode;
  /** Ordered navigation items leading to the current page. */
  breadcrumbs: CustomBreadcrumbItem[];
  /** Introductory text shown under the title. Omit it for a title-only banner. */
  children?: ReactNode;
  /** Uses the reduced banner padding. */
  compact?: boolean;
  /** Hides the breadcrumb row without removing it from the layout. */
  hideBreadcrumb?: boolean;
}

/**
 * The standard page banner: breadcrumb, title and optional introduction.
 *
 * The title spacing follows the content, so there is no spacing prop: a title
 * with an introduction sits close to it, and a title on its own gets more room.
 */
const PageBanner = ({
  title,
  breadcrumbs,
  children,
  compact = false,
  hideBreadcrumb = false,
}: Readonly<PageBannerProps>) => {
  const hasIntro = Boolean(children);

  return (
    <section className='default-banner-background page-banner'>
      <div className='nmi-content-container'>
        <div className='page-banner-breadcrumb' hidden={hideBreadcrumb}>
          <CustomBreadcrumb breadcrumbs={breadcrumbs} />
        </div>
        <div
          className={`page-banner-content ${compact ? 'gs-wrapper-sm' : 'gs-wrapper'}`}
        >
          <div className='page-banner-copy'>
            <h1
              id='page-title'
              tabIndex={-1}
              className={`banner-title ${hasIntro ? 'page-banner-title-intro' : 'page-banner-title-only'}`}
            >
              {title}
            </h1>
            {hasIntro && <HeaderIntroText>{children}</HeaderIntroText>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageBanner;
