import type { ReactNode } from 'react';
import { Col, Container, Row } from 'react-bootstrap';

export interface PageContentProps {
  children: ReactNode;
}

const PageContent = ({ children }: Readonly<PageContentProps>) => (
  <Container fluid id='main' role='main' className='px-0' tabIndex={-1}>
    <Container className='py-5'>
      <Row className='mb-5'>
        <Col sm={12} md={10} lg={8} className='mx-auto'>
          {children}
        </Col>
      </Row>
    </Container>
  </Container>
);

export default PageContent;
