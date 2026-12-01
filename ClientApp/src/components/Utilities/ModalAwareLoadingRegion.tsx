import type { ReactNode } from 'react';
import { Col, Row } from 'react-bootstrap';
import BlockUISpinner from '../BlockUISpinner';

export interface ModalAwareLoadingRegionProps {
  children: ReactNode;
  isDataLoading: boolean;
  isModalOpen: boolean;
}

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
