import type { ReactNode } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import CustomBreadcrumb from '../Breadcrumb';
import type { CustomBreadcrumbItem } from '../Breadcrumb';
import HeaderIntroText from '../HeaderIntroText';

export interface PageBannerProps {
  /** Rendered once per page as the `h1` route-change and skip-link focus target. */
  title: ReactNode;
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
    <Container fluid className='default-banner-background mb-5'>
      <Container>
        <Row>
          <Col hidden={hideBreadcrumb}>
            <CustomBreadcrumb breadcrumbs={breadcrumbs} />
          </Col>
        </Row>
        <Row className={compact ? 'gs-wrapper-sm' : 'gs-wrapper'}>
          <Col md={12} lg={9}>
            <h1
              id='page-title'
              tabIndex={-1}
              className={`banner-title ${hasIntro ? 'mb-2' : 'mb-4'}`}
            >
              {title}
            </h1>
            {hasIntro && <HeaderIntroText>{children}</HeaderIntroText>}
          </Col>
        </Row>
      </Container>
    </Container>
  );
};

export default PageBanner;
