import preview from '../../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import type { Dispatch, SetStateAction } from 'react';
import type {
  DashboardClient,
  PagedListOfDashboardItemDto,
} from '../../api/web-api-client';
import type { useAccountDispatch } from '../../authentication/hooks';
import {
  applyErrorNotifications,
  checkAcceptedQuoteStatus,
  DEFAULT_SEARCH_PLACEHOLDER,
  type DashboardErrorStatus,
  fetchRequestsByTab,
  handleDashboardLoadError,
  handleNotificationScroll,
  resolveFilterParams,
} from './dashboard.helpers';
import { DashboardTab } from '../../components/SearchFilter/types';
import { defaultFilter } from '../common/constants';
import { DashboardItemStatus } from '../common/enums';
import { StatusEnumDto } from '../../api/web-api-client';
import { HttpStatusCode } from '../../types';
import SessionStorageCache from '../../storage/sessionStorageCache';

const meta = preview.meta({
  title: 'Routes/Dashboard/Helpers',
  component: () => null,
});

export const HelperCoverage = meta.story({
  play: async () => {
    const emptyResponse = { items: [] } as PagedListOfDashboardItemDto;
    const quotes = fn(() => Promise.resolve(emptyResponse));
    const artefacts = fn(() => Promise.resolve(emptyResponse));
    const drafts = fn(() => Promise.resolve(emptyResponse));
    const client = {
      getDashboardQuotesByPortalID: quotes,
      getDashboardArtefactsByPortalID: artefacts,
      getDashboardDraftsByPortalID: drafts,
    } as unknown as DashboardClient;
    const params = {
      client,
      sortOrder: 'ascending',
      currentPage: 2,
      pageSize: 10,
      accountDetailsCrmGuid: 'account-id',
      filterSearchText: 'model',
      actualYear: '2025',
      actualStatus: StatusEnumDto.Submitted,
      signal: undefined,
    };

    await expect(DEFAULT_SEARCH_PLACEHOLDER).toBe(
      'Search by manufacturer, model, serial...',
    );
    handleNotificationScroll();
    const notification = document.createElement('div');
    notification.id = 'notif-helper-coverage';
    document.body.append(notification);
    const scrollIntoView = fn();
    Object.defineProperty(notification, 'scrollIntoView', {
      value: scrollIntoView,
    });
    handleNotificationScroll();
    await expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    });
    notification.remove();

    await fetchRequestsByTab({ ...params, tab: DashboardTab.Requests });
    await fetchRequestsByTab({ ...params, tab: DashboardTab.Instruments });
    await fetchRequestsByTab({ ...params, tab: DashboardTab.Drafts });
    await expect(quotes).toHaveBeenCalledTimes(1);
    await expect(artefacts).toHaveBeenCalledTimes(1);
    await expect(drafts).toHaveBeenCalledTimes(1);

    const defaults = resolveFilterParams(
      defaultFilter.filterYearType,
      defaultFilter.filterStatusType,
    );
    const selected = resolveFilterParams('2025', StatusEnumDto.QuoteAccepted);
    await expect(defaults).toEqual({
      actualYear: undefined,
      actualStatus: undefined,
    });
    await expect(selected).toEqual({
      actualYear: '2025',
      actualStatus: StatusEnumDto.QuoteAccepted,
    });
    await expect(
      resolveFilterParams(undefined, 'unknown').actualStatus,
    ).toBeUndefined();

    SessionStorageCache().clear();
    checkAcceptedQuoteStatus({ items: [] });
    SessionStorageCache().setItem('accepted-quote-id', 'accepted-quote-id');
    checkAcceptedQuoteStatus({});
    await expect(
      SessionStorageCache().getItem('accepted-quote-id'),
    ).toBeUndefined();

    SessionStorageCache().setItem('accepted-quote-id', 'accepted-quote-id');
    checkAcceptedQuoteStatus({ items: [] });
    await expect(
      SessionStorageCache().getItem('accepted-quote-id'),
    ).toBeUndefined();

    SessionStorageCache().setItem('accepted-quote-id', 'accepted-quote-id');
    const unchanged = {
      referenceId: 'accepted-quote-id',
      status: DashboardItemStatus.QuoteAccepted,
    };
    checkAcceptedQuoteStatus({
      items: [unchanged],
    });
    await expect(unchanged.status).toBe(DashboardItemStatus.QuoteAccepted);

    SessionStorageCache().setItem('accepted-quote-id', 'accepted-quote-id');
    const quoteWithoutDetails = {
      referenceId: 'accepted-quote-id',
      status: DashboardItemStatus.QuoteAvailable,
      quote: { artefactName: undefined as string | undefined },
    };
    checkAcceptedQuoteStatus({
      items: [quoteWithoutDetails],
    });
    await expect(quoteWithoutDetails.status).toBe(
      DashboardItemStatus.QuoteAccepted,
    );
    await expect(quoteWithoutDetails.quote.artefactName).toBeUndefined();
    await expect(SessionStorageCache().getItem('view-quote-id')).toBe(
      'accepted-quote-id',
    );

    SessionStorageCache().setItem('accepted-quote-id', 'accepted-quote-id');
    const quoteWithoutQuote = {
      referenceId: 'accepted-quote-id',
      status: DashboardItemStatus.QuoteAvailable,
    };
    checkAcceptedQuoteStatus({
      items: [quoteWithoutQuote],
    });
    await expect(quoteWithoutQuote.status).toBe(
      DashboardItemStatus.QuoteAccepted,
    );

    SessionStorageCache().setItem('accepted-quote-id', 'accepted-quote-id');
    const accepted = {
      referenceId: 'accepted-quote-id',
      status: DashboardItemStatus.QuoteAvailable,
      quote: { artefactName: 'old name' },
      requestForQuote: { artefactName: 'new name' },
      lastUpdated: undefined as Date | undefined,
    };
    const beforeAccepted = {
      referenceId: 'first',
      status: DashboardItemStatus.QuoteSubmitted,
    };
    const acceptedItems = [beforeAccepted, accepted];
    checkAcceptedQuoteStatus({
      items: acceptedItems,
    });
    await expect(acceptedItems[0]).toBe(accepted);
    await expect(accepted.quote.artefactName).toBe('new name');
    await expect(accepted.lastUpdated).toBeInstanceOf(Date);
    await expect(SessionStorageCache().getItem('view-quote-id')).toBe(
      'accepted-quote-id',
    );

    const updates: DashboardErrorStatus[] = [];
    let errorState: DashboardErrorStatus = {
      hasError: false,
      status: 0,
      forbidden: false,
      noThirdPartyAccess: false,
    };
    const setErrorStatus: Dispatch<SetStateAction<DashboardErrorStatus>> = (
      update,
    ) => {
      errorState = typeof update === 'function' ? update(errorState) : update;
      updates.push(errorState);
    };
    handleDashboardLoadError({}, setErrorStatus);
    await expect(errorState.hasError).toBe(true);
    handleDashboardLoadError(
      { status: HttpStatusCode.Forbidden },
      setErrorStatus,
    );
    await expect(errorState.forbidden).toBe(true);
    handleDashboardLoadError(
      {
        status: HttpStatusCode.Forbidden,
        title: 'No third-party access for account',
      },
      setErrorStatus,
    );
    await expect(errorState.noThirdPartyAccess).toBe(true);
    await expect(errorState.status).toBe(HttpStatusCode.Forbidden);

    const dispatch = { setTargetOrganisation: fn() } as unknown as ReturnType<
      typeof useAccountDispatch
    >;
    applyErrorNotifications(
      true,
      true,
      undefined,
      undefined,
      undefined,
      dispatch,
      setErrorStatus,
    );
    applyErrorNotifications(
      false,
      true,
      'Organisation',
      '123',
      'Trading name',
      null,
      setErrorStatus,
    );
    applyErrorNotifications(
      false,
      false,
      undefined,
      undefined,
      undefined,
      null,
      setErrorStatus,
    );
    await expect(dispatch?.setTargetOrganisation).toHaveBeenCalledWith('', '');
    await expect(errorState.noThirdPartyAccess).toBe(false);
    await expect(updates.length).toBeGreaterThan(0);
  },
});
