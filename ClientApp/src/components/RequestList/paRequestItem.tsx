import type React from 'react';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Row, Col, Card } from 'react-bootstrap';
import { useMsal } from '@azure/msal-react';
import {
  type PatternApprovalDashboardDetailsDto,
  ApplicationClient,
  ApplicationType,
} from '../../api/web-api-client';
import { PaDashboardItemStatus } from '../../routes/common/enums';
import StatusPill from '../Pill/StatusPill';
import SecondaryButton from '../Buttons/SecondaryButton';
import Actions, { type DropdownActionItem } from '../Actions';
import { trackGAEvent } from '../../analytics/GoogleAnalytics';
import { DashboardTab } from '../SearchFilter/types';
import ConfirmationModal from '../modals/ConfirmationModal';
import { silentRequestFor } from '../../authentication/silentRequest';
import AppLogger from '../../instrumentation/AppLogger';
import { setDashboardNotification } from '../../storage/notification';
import { NotificationSeverity } from '../../storage/types';
import { toPaDashboardItemStatus } from '../../routes/common/helperFunctions';
import { omitUndefined } from '../../utils/omitUndefined';

const formattedDate = (dateToFormat: Date | string | undefined) =>
  dateToFormat
    ? new Date(dateToFormat).toLocaleDateString('en-AU', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

const isNonEmptyReferenceId = (
  referenceId: string | undefined,
): referenceId is string =>
  typeof referenceId === 'string' && referenceId.trim().length > 0;

export interface PaRequestItemProps {
  /** Pattern approval request details displayed in the dashboard item. */
  request: PatternApprovalDashboardDetailsDto;
  /** Dashboard tab used to select the actions available for this request. */
  tab: DashboardTab;
  /** Receives the success state after a request is deleted. */
  setDeleteSuccess: (success: boolean) => void;
}

enum PaRequestAction {
  Delete = 'Delete',
  Edit = 'Edit',
  Messages = 'Messages',
}

/** Renders a pattern approval request item with its status and actions. */
const PaRequestItem = ({
  request,
  tab,
  setDeleteSuccess,
}: Readonly<PaRequestItemProps>) => {
  const {
    referenceId,
    portalReferenceId,
    status,
    title,
    lastUpdated,
    statusDetail,
    summary,
    appliedFor,
    assessedAs,
  } = request;

  const heading = title;
  const [deleteId, setDeleteId] = useState<string>();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const { accounts, instance } = useMsal();
  const viewApplicationVisibleStatuses = [
    PaDashboardItemStatus.PaSubmitted,
    PaDashboardItemStatus.PaInProgress,
    PaDashboardItemStatus.PaOnHold,
    PaDashboardItemStatus.PaCompleted,
  ];
  const mappedStatus = toPaDashboardItemStatus(status);
  const isViewApplicationVisible =
    mappedStatus !== undefined &&
    viewApplicationVisibleStatuses.includes(mappedStatus);

  const cardRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  const onDelete = () => (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    if (!isNonEmptyReferenceId(portalReferenceId)) {
      return;
    }

    setDeleteId(portalReferenceId);
    setDeleteDialogOpen(true);
  };

  const closeModal = () => {
    setDeleteDialogOpen(false);
  };

  const onRemoveItem = async () => {
    if (!isNonEmptyReferenceId(deleteId)) {
      closeModal();
      return;
    }

    try {
      const client = new ApplicationClient();
      const tokenResult = await instance.acquireTokenSilent(
        silentRequestFor(accounts[0]),
      );
      client.setAuthToken(tokenResult.accessToken);

      await client.deleteApplication(deleteId, {
        applicationType: ApplicationType.PatternApproval,
      });
      setDashboardNotification({
        message: 'The draft request has been successfully deleted',
        severity: NotificationSeverity.Success,
      });

      closeModal();
      setDeleteSuccess(true);
    } catch (e) {
      AppLogger.error(`Failed to delete application: ${deleteId}`, e as Error);
      closeModal();
    }
  };

  const navigate = useNavigate();
  const messageCount = request.unreadMessageCount ?? 0;

  // Routes and element ids are built from the portal reference id; without one
  // the card still renders, but nothing links anywhere or carries a bogus id.
  const portalId = isNonEmptyReferenceId(portalReferenceId)
    ? portalReferenceId
    : undefined;
  const portalRoute = (suffix: string) =>
    portalId === undefined ? undefined : `/ta/${portalId}${suffix}`;
  const portalElementId = (prefix: string, suffix = '') =>
    portalId === undefined ? undefined : `${prefix}${portalId}${suffix}`;
  const messagesRoute = portalRoute('/manage?tab=messages');
  const appDetailsRoute = portalRoute('/manage');
  const editApplicationRoute = portalRoute('');
  const editRoute =
    tab === DashboardTab.Drafts ? editApplicationRoute : appDetailsRoute;

  function navigateTo(route: string | undefined) {
    if (route !== undefined) void navigate(route);
  }

  function routeToMessages() {
    navigateTo(messagesRoute);
    trackGAEvent('Application item/view messages');
  }

  const getActions = (): DropdownActionItem[] => {
    const actions: DropdownActionItem[] = [];

    switch (mappedStatus) {
      case PaDashboardItemStatus.PaDraft:
        actions.push(
          {
            action: PaRequestAction.Edit,
            text: 'Resume application',
            ...omitUndefined({ route: editRoute }),
            onClick: () => {
              trackGAEvent('Editapplication');
            },
          },
          {
            action: PaRequestAction.Delete,
            text: 'Delete application',
            onClick: (e) => {
              onDelete()(e);
              trackGAEvent('Deleteapplication');
            },
          },
        );
        break;
      case PaDashboardItemStatus.PaSubmitted:
      case PaDashboardItemStatus.PaInProgress:
      case PaDashboardItemStatus.PaOnHold:
      case PaDashboardItemStatus.PaCompleted:
        actions.push(
          {
            action: PaRequestAction.Edit,
            text: 'View application details',
            ...omitUndefined({ route: editRoute }),
            onClick: () => {
              trackGAEvent('Viewapplicationdetails');
            },
          },
          {
            action: PaRequestAction.Messages,
            text: 'View messages',
            onClick: routeToMessages,
          },
        );
        break;
      default:
        break;
    }
    return actions;
  };

  // Card aria-labelledby
  const cardSummaryId = portalElementId('card-summary-');
  const labelledBy = isFocused ? '' : cardSummaryId;

  return (
    <>
      <Card
        ref={cardRef}
        id={portalElementId('RefId-')}
        className='mb-4 p-2 shadow'
        tabIndex={0}
        aria-labelledby={labelledBy}
        onFocus={() => {
          setIsFocused(true);
        }}
        onBlur={() => {
          setIsFocused(false);
        }}
      >
        <Card.Body>
          <Row className='mb-4 align-items-center'>
            <Col lg={9}>
              <h3 id={cardSummaryId} className='mb-1'>
                {heading ? `${heading} ` : 'Draft request for Quote '}
              </h3>
            </Col>
            <Col lg={2} className='py-1' aria-hidden={!isFocused}>
              <Col className='small d-flex justify-content-end'>
                <StatusPill
                  status={mappedStatus ?? status ?? 'Unknown status'}
                />
              </Col>
            </Col>
            <Col lg={1} className='text-end'>
              <Actions
                {...omitUndefined({ id: portalElementId('actions-') })}
                as='icon'
                variant='Blue'
                dropDownActions={getActions()}
                align='start'
                containerClassName='dash-item-actions align-self-center'
                onItemClick={onDelete()}
              />
            </Col>
          </Row>
          <Row className='-mb-3'>
            <Col>
              <Row>
                <Col md={6}>
                  <p className='fw-bold small pb-0 mb-0 lh-sm'>Reference ID</p>
                  <p className='small'>{referenceId}</p>
                </Col>
                <Col md={6}>
                  <p className='fw-bold small pb-0 mb-0 lh-sm'>Applied for</p>
                  <p className='small'>{appliedFor}</p>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <p className='fw-bold small pb-0 mb-0 lh-sm'>Last Updated</p>
                  <p className='small'>{formattedDate(lastUpdated)}</p>
                </Col>
                <Col md={6}>
                  <p className='fw-bold small pb-0 mb-0 lh-sm'>
                    Assessed by NMI as
                  </p>
                  <p className='small'>{assessedAs}</p>
                </Col>
              </Row>
              <Row>
                <Col md={12}>
                  <p className='fw-bold small pb-0 mb-0 lh-sm'>
                    Summary of your application
                  </p>
                  <p className='small text-truncate text-truncate-2 lh-sm'>
                    {summary}
                  </p>
                </Col>
              </Row>
              <Row>
                <Col md={12}>
                  <p className='fw-bold small pb-0 mb-0 lh-sm'>Status detail</p>
                  <p className='small'>
                    <StatusPill
                      status={mappedStatus ?? status ?? 'Unknown status'}
                    />
                    {statusDetail}
                  </p>
                </Col>
              </Row>
            </Col>
          </Row>
          <Row className='-d-none'>
            <Col md className='text-center'>
              {isViewApplicationVisible ? (
                <SecondaryButton
                  type='button'
                  data-testid={portalElementId(
                    'RefId-',
                    '-view-details-button',
                  )}
                  className='ms-md-auto'
                  onClick={() => {
                    trackGAEvent('Application item/view details');
                    navigateTo(appDetailsRoute);
                  }}
                >
                  View application details
                </SecondaryButton>
              ) : (
                <SecondaryButton
                  type='button'
                  data-testid={portalElementId('RefId-', '-resume-appl-button')}
                  className='ms-md-auto'
                  onClick={() => {
                    trackGAEvent('Application item/resume application');
                    navigateTo(editRoute);
                  }}
                >
                  Resume application
                </SecondaryButton>
              )}
              {status !== PaDashboardItemStatus.PaDraft && (
                <SecondaryButton
                  type='button'
                  onClick={() => {
                    routeToMessages();
                  }}
                  className='ms-4'
                >
                  <span title={`${messageCount} unread messages`}>
                    <span className='d-none d-md-inline-block'>
                      {'Messages '}
                    </span>
                    {messageCount > 0 && (
                      <>
                        <span className='-me-md-2'>
                          <output
                            className='badge badge-sm rounded-pill d-inline fade show bg-dark-red text-white'
                            style={{ fontFamily: 'monospace', top: '-10px' }}
                          >
                            {messageCount}
                          </output>
                        </span>
                        <span className='visually-hidden'>{' unread'}</span>
                      </>
                    )}
                  </span>
                </SecondaryButton>
              )}
            </Col>
          </Row>
        </Card.Body>
      </Card>
      <ConfirmationModal
        closeModal={closeModal}
        isOpen={deleteDialogOpen}
        titleText='Confirm deletion'
        bodyText={
          <p>
            {'Are you sure you want to delete this draft application with id: '}
            <strong className='me-1'>{portalReferenceId}</strong>?
          </p>
        }
        onModalNo={closeModal}
        onModalYes={() => {
          void onRemoveItem();
        }}
        noButtonTitle='Cancel'
        yesButtonTitle='Yes, delete application'
      />
    </>
  );
};

export default PaRequestItem;
