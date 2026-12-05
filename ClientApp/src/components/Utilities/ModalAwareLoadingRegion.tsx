import type { ReactNode } from 'react';
import { Col, Row } from 'react-bootstrap';
import BlockUISpinner from '../BlockUISpinner';

export interface ModalAwareLoadingRegionProps {
  /** Content displayed when the region is not showing its loading state. */
  children: ReactNode;
  /** Whether the region should display the loading indicator. */
  isDataLoading: boolean;
  /** Whether a modal is open above the region. */
  isModalOpen: boolean;
}

/** Suppresses background loading announcements and makes the region inert under a modal. */
const ModalAwareLoadingRegion = ({
  children,
  isDataLoading,
  isModalOpen,
}: Readonly<ModalAwareLoadingRegionProps>) => (
  <Row className='mb-4'>
    <Col
      inert={isModalOpen}
      aria-busy={!isModalOpen && isDataLoading}
      aria-live={isModalOpen ? undefined : 'polite'}
    >
      {!isModalOpen && isDataLoading ? (
        <BlockUISpinner partial>
          <p>Loading data...</p>
        </BlockUISpinner>
      ) : (
        children
      )}
    </Col>
  </Row>
);

export default ModalAwareLoadingRegion;
