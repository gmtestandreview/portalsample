import type React from 'react';
import { useNavigate } from 'react-router';
import type { NavigateFunction } from 'react-router';
import type {
  DashboardItemDto,
  RequestForQuoteDto,
} from '../../api/web-api-client';
import type { DashboardItemStatus } from '../../routes/common/enums';
import { toDashboardItemStatus } from '../../routes/common/helperFunctions';
import { viewArtefactHeadingStatus } from '../../routes/common/quoteStatus';
import { useModalDispatch } from '../modals/ModalContext';

export const formattedDate = (dateToFormat: Date | string | undefined) =>
  dateToFormat
    ? new Date(dateToFormat).toLocaleDateString('en-AU', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

export const resolveRequestHeading = (
  mappedStatus: DashboardItemStatus | undefined,
  requestForQuote: RequestForQuoteDto | undefined,
  artefactHeading: string | undefined,
) => {
  const showArtefactHeading =
    mappedStatus !== undefined &&
    viewArtefactHeadingStatus.includes(mappedStatus);
  const headingNoArtefact = requestForQuote?.manufacturer
    ? `${requestForQuote.manufacturer} ${requestForQuote.model ?? ''}`
    : 'Draft Request For Quote';

  return showArtefactHeading ? artefactHeading : headingNoArtefact;
};

export const useDashboardItemControls = (referenceId: string | undefined) => {
  const modalDispatch = useModalDispatch();
  const navigate: NavigateFunction = useNavigate();

  const onShowRFQDeleteModalClick = () => {
    if (referenceId !== undefined) {
      modalDispatch?.setShowRFQDeleteModal(true, referenceId);
    }
  };
  const onDelete = () => (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    onShowRFQDeleteModalClick();
  };

  return { navigate, onDelete, onShowRFQDeleteModalClick };
};

export const useDashboardRequestItem = (
  request: DashboardItemDto,
  artefactHeading: string | undefined,
) => {
  const { referenceId, status, requestForQuote, quote } = request;
  const mappedStatus = toDashboardItemStatus(status);
  const heading = resolveRequestHeading(
    mappedStatus,
    requestForQuote,
    artefactHeading,
  );
  const requestForQuoteId = quote?.quotationId;
  const controls = useDashboardItemControls(referenceId);

  return {
    referenceId,
    mappedStatus,
    heading,
    requestForQuoteId,
    ...controls,
  };
};
