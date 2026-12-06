import { useIsAuthenticated } from '@azure/msal-react';
import { Navigate, useLocation } from 'react-router';
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  useAccountDispatch,
  useAccountState,
} from '../../authentication/hooks';
import { mergeCompleteAccountContext } from '../../authentication/accountContextHelpers';
import Layout from '../../components/Layout';
import TermsAndConditionModal from '../../components/modals/TermsAndCondition';
import {
  clearDashboardNotification,
  getBranchModalNotification,
} from '../../storage/notification';
import BranchSelectorModal from '../../components/modals/BranchSelectorModal';
import RouteChangeScrollTop from '../../components/Utilities/routeChangeScrollTop';
import BackToTopButton from '../../components/Utilities/backToTopButton';
import { useRouteAccessibility } from '../../hooks/useRouteAccessibility';
import RFQDeleteModal from '../../components/modals/RFQDeleteModal';
import {
  ModalStateCtx,
  ModalDispatchCtx,
} from '../../components/modals/ModalContext';
import type { ModalState } from '../../components/modals/ModalContext';
import { BranchSelectionModalMode } from '../../components/modals/BranchSelectorModal/enums';

export interface PreConditionsProps {
  /** Route content rendered after authentication and account checks. */
  children: ReactNode;
  /** Includes the portal header and footer around the protected content. */
  displayHeaderAndFooter?: boolean;
}

/** Checks the user's access and required conditions before portal navigation. */
const PreConditions = (props: Readonly<PreConditionsProps>) => {
  const { children, displayHeaderAndFooter } = props;
  const isAuthenticated = useIsAuthenticated();
  const accountDispatch = useAccountDispatch();
  const account = mergeCompleteAccountContext(
    useAccountState(),
    accountDispatch,
  );
  const location = useLocation();
  const path = location.pathname;
  const { announcement } = useRouteAccessibility();
  const [modalState, setModalState] = useState<ModalState>(() => ({
    showBranchSelector: !!getBranchModalNotification(),
    showRFQDeleteModal: false,
    branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
  }));

  const setShowBranchSelector = useCallback(
    (show: boolean) => {
      accountDispatch?.setShowBranchSelector(show);
      setModalState((prev) => ({
        ...prev,
        showBranchSelector: show,
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
      }));
    },
    [accountDispatch],
  );

  const setShowRFQDeleteModal = useCallback((show: boolean, rfqId: string) => {
    setModalState((prev) => ({ ...prev, showRFQDeleteModal: show, rfqId }));
  }, []);

  const setShowRFQSelectModal = useCallback(
    (show: boolean, rfqId: string, callingPath: string) => {
      accountDispatch?.setShowRFQSelectModal(show, rfqId, callingPath);
      setModalState((prev) => ({
        ...prev,
        showBranchSelector: show,
        branchSelectionModalMode: BranchSelectionModalMode.RFQSelectOrg,
        rfqId,
        callingPath,
      }));
    },
    [accountDispatch],
  );

  const modalDispatch = useMemo(
    () => ({
      setShowBranchSelector,
      setShowRFQDeleteModal,
      setShowRFQSelectModal,
    }),
    [setShowBranchSelector, setShowRFQDeleteModal, setShowRFQSelectModal],
  );

  // Loose `!= null` is deliberate: it means "an organisation exists", covering both
  // null and undefined. The API contract declares defaultOrganisationId as
  // `number | undefined` and never emits null, so the previous strict `!== null`
  // was always true and this guard never blocked - sending users with no
  // organisation to /create-account instead of the intended /create-contact.
  // Matches hasDefaultOrganisationId() in components/modals/BranchSelectorModal.
  const redirectToCreateAccount =
    isAuthenticated &&
    account?.details?.defaultOrganisationId != null &&
    !account.details.accountCreationCompleted &&
    !path.includes('create-account');

  const redirectToCreateContact =
    isAuthenticated &&
    !redirectToCreateAccount &&
    account?.details?.accountContactCompleted === false &&
    !path.includes('create-contact') &&
    !path.includes('create-account');

  const redirectToDashboard =
    isAuthenticated &&
    account?.details?.accountCreationCompleted === true &&
    account.details.accountContactCompleted &&
    (path.includes('create-account') || path.includes('create-contact'));

  const showTermsAndConditions =
    isAuthenticated && account?.details?.userAcceptedTermsOfUse === false;

  const autoShowBranchSelector =
    isAuthenticated &&
    account?.details?.userAcceptedTermsOfUse === true &&
    account.details.defaultOrganisationId == null &&
    account.details.accountContactCompleted &&
    !path.includes('success-creating-account');

  const showBranchSelector =
    autoShowBranchSelector || modalState.showBranchSelector;
  const showRFQDelete = modalState.showRFQDeleteModal;

  // When the branch selector is forced open, expose that through the modal
  // context directly rather than copying it into state from an effect.
  const contextModalState = useMemo<ModalState>(
    () =>
      autoShowBranchSelector && !modalState.showBranchSelector
        ? {
            ...modalState,
            showBranchSelector: true,
            branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
          }
        : modalState,
    [autoShowBranchSelector, modalState],
  );

  useEffect(() => {
    if (path && path !== '/' && !path.includes('dashboard')) {
      clearDashboardNotification();
    }
  }, [path]);

  const isModalOpen =
    showBranchSelector || showRFQDelete || showTermsAndConditions;

  const renderWithLayout = () => (
    <Layout>
      {children}
      {showTermsAndConditions ? <TermsAndConditionModal /> : null}
      {showBranchSelector ? <BranchSelectorModal /> : null}
      {showRFQDelete ? <RFQDeleteModal /> : null}
    </Layout>
  );

  const renderWithoutLayout = () => (
    <>
      {children}
      {showTermsAndConditions ? <TermsAndConditionModal /> : null}
      {showBranchSelector ? <BranchSelectorModal /> : null}
      <BackToTopButton />
      <span className='visually-hidden' role='status' aria-live='polite'>
        {announcement}
      </span>
      <RouteChangeScrollTop />
    </>
  );

  if (redirectToCreateAccount) {
    return <Navigate to='/create-account' />;
  }

  if (redirectToCreateContact) {
    return <Navigate to='/create-contact' />;
  }

  if (redirectToDashboard) {
    return <Navigate to='/' />;
  }

  return (
    <ModalStateCtx.Provider value={contextModalState}>
      <ModalDispatchCtx.Provider value={modalDispatch}>
        <div inert={isModalOpen}>
          {displayHeaderAndFooter ? renderWithLayout() : renderWithoutLayout()}
        </div>
      </ModalDispatchCtx.Provider>
    </ModalStateCtx.Provider>
  );
};

export default PreConditions;
