import { orIfEmpty } from '../../utils/orIfEmpty';
import { Link } from 'react-router';
import type { NavigateFunction } from 'react-router';
import { Row, Col, Tab, Card, Button, Table } from 'react-bootstrap';
import Nav from 'react-bootstrap/Nav';
import type {
  InstrumentArtefactDto,
  DashboardItemDto,
} from '../../api/web-api-client';
import Actions from '../Actions';
import type { DropdownActionItem } from '../Actions';
import { DashboardItemStatus, ReportStatus } from '../../routes/common/enums';
import { trackGAEvent } from '../../analytics/GoogleAnalytics';
import {
  toDashboardItemStatus,
  toReportStatus,
} from '../../routes/common/helperFunctions';
import RequestDetailsContent from './RequestDetailsContent';
import {
  formattedDate,
  resolveRequestHeading,
  useDashboardItemControls,
} from './requestListUtils';

const renderInstrumentReportsContent = (
  requestForQuoteId: string | undefined,
  artefact: InstrumentArtefactDto,
  navigate: NavigateFunction,
  referenceId: string,
) => {
  const mappedReportStatus = toReportStatus(artefact.tmasStatus);
  const reportStatus = mappedReportStatus ?? ReportStatus.NotIssued;
  const canViewLatestReport =
    mappedReportStatus !== undefined && reportStatus !== ReportStatus.Withdrawn;

  return (
    <>
      <Table
        id='instReports-table'
        data-testid='instReports-table'
        striped
        className='table-sm table-striped table-responsive-stack small mb-4'
        aria-live='off'
      >
        <caption id='caption-org-select-list' className='visually-hidden'>
          Measurement reports history for this instrument/artefact
        </caption>
        <thead key='instReportsHeadKeyForThead' className='visually-hidden'>
          <tr className='table-active'>
            <th scope='col' className='col-md-2 text-nowrap'>
              Report date
            </th>
            <th scope='col' className='col-md-2 text-nowrap'>
              Report ID
            </th>
            <th scope='col' className='col-md-4 text-nowrap'>
              Measurement report
            </th>
            <th scope='col' className='col-md-2 text-nowrap'>
              Measurement category
            </th>
            {/* <th scope='col' className='col-md-2 text-nowrap'>Report Status</th> */}
            <th scope='col' className='col-md-2 text-nowrap'>
              <span className='visually-hidden'>Actions</span>
            </th>
          </tr>
        </thead>
        <tbody key='instReportsTBodyKey'>
          <tr className='border-top-0'>
            <td data-header='Report date' className='col-md-2 pe-0'>
              {formattedDate(artefact.tmasTcReportDate) || 'N/A'}
            </td>
            <td data-header='Report ID' className='col-md-2'>
              {artefact.tmasTcReportName}
            </td>
            <td data-header='Measurement report' className='col-md-4'>
              {artefact.tmasMeasurementReportCertificateRequired}
            </td>
            <td data-header='Measurement category' className='col-md-2'>
              {artefact.tmasMeasurementCategoryName}
            </td>
            {/* <td data-header='Report Status' className='col-md-2'>
                        <StatusPill status={artefact.tmasStatus!} />
                    </td> */}
            <td data-header='Action' className='col-md-2'>
              <div>
                {canViewLatestReport && requestForQuoteId !== undefined && (
                  <Link
                    to={`/report/${requestForQuoteId}`}
                    aria-label='View latest report'
                    className='d-block mb-2'
                  >
                    View report
                  </Link>
                )}
                <span className='visually-hidden'>{' or '}</span>

                {artefact.tmasArtefactName !== undefined && (
                  <Link
                    to={`/instrument-reports/${encodeURIComponent(artefact.tmasArtefactName)}`}
                    aria-label='View all reports for this instrument/artefact'
                    className='d-block mb-2'
                  >
                    View all reports
                  </Link>
                )}
              </div>
            </td>
          </tr>
        </tbody>
      </Table>
      <Row>
        <Col />
        <Col md className='text-center'>
          {canViewLatestReport && requestForQuoteId !== undefined && (
            <Button
              variant='secondary'
              data-testid={
                artefact.tmasTcReportName === undefined
                  ? undefined
                  : `RefId-${artefact.tmasTcReportName}-view-latest-ReportDto-button`
              }
              className='ms-md-auto mb-3'
              onClick={() => {
                void navigate(`/report/${requestForQuoteId}`);
              }}
            >
              View latest report
            </Button>
          )}
        </Col>
        <Col md>
          <Link
            data-testid='request-for-quote-copy-button'
            to={`/request-for-quote-copy/${referenceId}`}
            className='d-inline-block py-2 text-nowrap'
          >
            Request recalibration
          </Link>
        </Col>
      </Row>
    </>
  );
};

/** Renders an instrument request item and its measurement details in the dashboard. */
const InstrumentItem = (props: Readonly<{ request: DashboardItemDto }>) => {
  const { request } = props;

  const {
    referenceId,
    status,
    requestedFor,
    requestForQuote,
    sourceReferenceId,
    artefact,
  } = request;
  const mappedStatus = toDashboardItemStatus(status);
  const heading = resolveRequestHeading(
    mappedStatus,
    requestForQuote,
    artefact?.tmasArtefactName,
  );
  const requestForQuoteId = request.quote?.quotationId;
  const { navigate, onDelete, onShowRFQDeleteModalClick } =
    useDashboardItemControls(referenceId);

  // Every route, id and test-id below is built from the reference id.
  if (referenceId === undefined) return null;

  const getActions = (): DropdownActionItem[] => {
    const actions: DropdownActionItem[] = [];

    switch (mappedStatus) {
      case DashboardItemStatus.QuoteDrafted:
        actions.push(
          {
            action: 'Edit',
            text: 'Edit request',
            route: `/request-for-quote/${referenceId}`,
            onClick: () => {
              trackGAEvent('Edit request');
            },
          },
          {
            action: 'Delete',
            text: 'Delete request',
            onClick: () => {
              onShowRFQDeleteModalClick();
              trackGAEvent('Delete request');
            },
          },
        );
        break;
      case DashboardItemStatus.ReportIssued:
        if (requestForQuoteId !== undefined) {
          actions.push({
            action: 'View',
            text: 'View latest report',
            route: `/report/${requestForQuoteId}`,
            onClick: () => {
              trackGAEvent('View latest report');
            },
          });
        }
        actions.push({
          action: 'View',
          text: 'Request recalibration',
          route: `/request-for-quote-copy/${referenceId}`,
          onClick: () => {
            trackGAEvent('Request recalibration');
          },
        });
        break;
      // RULE-015: BA confirmation pending — OPEN-ITEMS-BACKLOG P2 item 21.
      // 'Request recalibration' is offered while a report is still in progress. Recommendation
      // 2026-06-04: preserve existing behaviour; BA to confirm this is intentional before Phase 6
      // go-live. Do not change the status gate during migration.
      case DashboardItemStatus.ReportWithdrawn:
      case DashboardItemStatus.ReportInProgress:
        actions.push({
          action: 'View',
          text: 'Request recalibration',
          route: `/request-for-quote-copy/${referenceId}`,
          onClick: () => {
            trackGAEvent('Request recalibration');
          },
        });
        break;
      case DashboardItemStatus.QuoteAvailable:
        actions.push({
          action: 'View',
          text: 'View/accept quotation',
          route: `/quotation/${referenceId}`,
          onClick: () => {
            trackGAEvent('View/accept quotation');
          },
        });
        break;
      default:
        break;
    }

    return actions;
  };

  // Card aria-labelledby
  const cardSummaryId = `card-instr-summary-${referenceId}`;
  const cardTabContentId = `card-instr-tab-content-${referenceId}`;

  return (
    <li>
      <Card
        as='article'
        id={`RefId-${referenceId}`}
        key={`RefId-${referenceId}`}
        className='mb-4 p-2 shadow'
        aria-labelledby={cardSummaryId}
      >
        <Card.Body>
          <Row>
            <Col lg={8}>
              <h3 id={cardSummaryId} className='mb-1'>
                {orIfEmpty(heading, 'Draft request for Quote')}
              </h3>
              <p>
                <span className='d-block small mb-2'>
                  Testing and calibration service
                </span>
              </p>
            </Col>
            <Col lg={3} className='py-1'>
              <Row>
                <Col className='fw-bold small text-nowrap'>Most recent</Col>
                <Col className='small text-nowrap' />
              </Row>
              <Row>
                <Col className='fw-bold small text-nowrap'>Report ID:</Col>
                <Col className='small text-nowrap'>
                  {artefact?.tmasTcReportName}
                </Col>
              </Row>
              <Row>
                <Col className='fw-bold small'>Report date:</Col>
                <Col className='small'>
                  {formattedDate(artefact?.tmasTcReportDate)}
                </Col>
              </Row>
              <Row>
                <Col className='fw-bold small'>Requested for:</Col>
                <Col className='small'>{requestedFor}</Col>
              </Row>
            </Col>
            <Col lg={1} className='text-end'>
              <Actions
                id={`actions-${referenceId}`}
                as='icon'
                variant='Blue'
                dropDownActions={getActions()}
                align='start'
                containerClassName='dash-item-actions align-self-center'
                onItemClick={onDelete()}
              />
            </Col>
          </Row>
          <Row>
            <Col>
              <Tab.Container
                id={`tabs-${referenceId}`}
                defaultActiveKey='reports'
              >
                <Nav
                  as='ul'
                  variant='underline'
                  className='flex-nowrap overflow-x-auto no-scrollbars'
                >
                  <Nav.Item as='li' role='presentation'>
                    <Nav.Link eventKey='details' className='px-3'>
                      Details
                    </Nav.Link>
                  </Nav.Item>

                  <Nav.Item as='li' role='presentation'>
                    <Nav.Link eventKey='reports' className='px-3'>
                      Reports
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
                <Tab.Content id={cardTabContentId}>
                  <Tab.Pane eventKey='details'>
                    {requestForQuote && (
                      <RequestDetailsContent
                        requestForQuote={requestForQuote}
                        sourceReferenceId={sourceReferenceId}
                        display='instrument'
                      />
                    )}
                  </Tab.Pane>
                  <Tab.Pane eventKey='reports'>
                    {artefact &&
                      renderInstrumentReportsContent(
                        requestForQuoteId,
                        artefact,
                        navigate,
                        referenceId,
                      )}
                  </Tab.Pane>
                </Tab.Content>
              </Tab.Container>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </li>
  );
};

export default InstrumentItem;
