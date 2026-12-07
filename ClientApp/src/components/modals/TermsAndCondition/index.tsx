import { InteractionStatus } from '@azure/msal-browser';
import { useMsal } from '@azure/msal-react';
import { useState } from 'react';
import type { ReactElement } from 'react';
import type React from 'react';
import {
  useAccountState,
  useAccountDispatch,
} from '../../../authentication/hooks';
import PrimaryButton from '../../Buttons/PrimaryButton';
import LinkButton from '../../Buttons/LinkButton';
import ButtonGroup, { type ButtonGroupProps } from '../../Buttons/ButtonGroup';
import TermsOfUse from '../../Footer/termsOfUse';
import { UsersClient } from '../../../api/web-api-client';
import { silentRequestFor } from '../../../authentication/silentRequest';
import termsData from '../../../terms-config.json';
import { joinNameParts } from '../../../utils';
import { AlertError } from '../../Alert';
import AriaModal from '../AriaModal';

interface DefaultTermsAndConditionModalHeaderProps {
  userName?: string;
}

const DefaultTermsAndConditionModalHeader = (
  props: Readonly<DefaultTermsAndConditionModalHeaderProps>,
): ReactElement => {
  const { userName } = props;

  return <>{userName ? `Welcome, ${userName}` : 'Welcome'}</>;
};

// Any change to the text, update TermsVersion in terms-config.json
const DefaultTermsAndConditionModalBody = (): ReactElement => (
  <>
    <p>
      Before you begin, please read and agree to the NMI Services portal terms
      of use.
    </p>
    <h3 data-testid='termsofuse-heading'>Terms of use</h3>
    <TermsOfUse />
    <p>
      Please accept the Terms of use to continue. Alternatively, you may close
      your web browser session if you do not wish to continue.
    </p>
  </>
);

interface SavingTermsAndConditionErrorProps {
  showError: boolean;
}

const SavingTermsAndConditionError = (
  props: Readonly<SavingTermsAndConditionErrorProps>,
): ReactElement | null => {
  const { showError } = props;
  if (showError) {
    return (
      <AlertError className='d-flex'>
        <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
          <div className='bgCircle me-3'>
            <i className='icon-warning' aria-hidden='true' />
          </div>
        </div>
        <div>
          <p className='mb-3'>
            Error found trying to save terms and condition. Try again later!
          </p>
        </div>
      </AlertError>
    );
  }
  return null;
};

const AnchorLinkToNmi = (): React.JSX.Element => (
  <LinkButton
    as='a'
    data-testid='exit-portal-button'
    href='/sign-out'
    variant='tertiary'
    className='me-md-auto order-2 order-md-0'
  >
    <i className='icon-back me-1' aria-hidden='true' />
    {' Exit portal'}
  </LinkButton>
);

interface AgreeButtonProps {
  onClick: () => void;
}

const AgreeButton = (props: Readonly<AgreeButtonProps>): React.JSX.Element => {
  const { onClick } = props;
  return (
    <PrimaryButton
      data-testid='agree-continue-button'
      onClick={onClick}
      className='ms-md-auto'
    >
      Agree and continue
    </PrimaryButton>
  );
};

type TermAndConditionButtonsProps = ButtonGroupProps;

const TermAndConditionButtons = (
  props: Readonly<TermAndConditionButtonsProps>,
) => {
  const { left, right } = props;
  return <ButtonGroup left={left} right={right} />;
};

const TermsAndConditionModal = () => {
  const [savingTermsAndConditionError, setSavingTermsAndConditionError] =
    useState(false);
  const { inProgress, accounts, instance } = useMsal();
  const accountState = useAccountState();
  const accountDispatch = useAccountDispatch();

  const onContinueTermsAndConditionModal = async () => {
    if (inProgress === InteractionStatus.None && accounts.length > 0) {
      const client = new UsersClient();
      const tokenResult = await instance.acquireTokenSilent(
        silentRequestFor(accounts[0]),
      );
      client.setAuthToken(tokenResult.accessToken);

      try {
        await client.acceptTermsAndCondition({
          termsVersion: +termsData.TermsVersion,
        });
        if (accountDispatch) {
          accountDispatch.setAgree();
        }
      } catch {
        setSavingTermsAndConditionError(true);
      }
    }
  };

  const anchorLink = () => <AnchorLinkToNmi />;

  const agreeButton = () => (
    <AgreeButton onClick={() => void onContinueTermsAndConditionModal()} />
  );

  return (
    <AriaModal
      isOpen={!accountState?.details?.userAcceptedTermsOfUse}
      title={
        <>
          <DefaultTermsAndConditionModalHeader
            userName={joinNameParts(
              accountState?.details?.givenName,
              accountState?.details?.familyName,
            )}
          />
          <span className='visually-hidden'> (modal dialog)</span>
        </>
      }
      size='lg'
      testId='prompt-termsandcondition-modal'
      titleAs='h2'
      headerContent={
        <SavingTermsAndConditionError
          showError={savingTermsAndConditionError}
        />
      }
      footer={
        <TermAndConditionButtons
          left={anchorLink}
          right={() => agreeButton()}
        />
      }
    >
      <DefaultTermsAndConditionModalBody />
    </AriaModal>
  );
};

export default TermsAndConditionModal;
