import { useMsal } from '@azure/msal-react';
import { useState } from 'react';
import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import {
  Title,
  type PatternApprovalOrgAndContact,
} from '../../api/web-api-client';
import type { AccountDetails } from '../../authentication/accountContext';
import { withPortalProviders } from '../../storybook/storybookHarness';
import OrganisationAndContactProps from './organisationAndContactProps';
import supportingDocumentsProps from './supportingDocumentsProps';

const APPLICATION_ID = 'TA-2024-000555';
const accountDetails: AccountDetails = {
  organisation: 'Storybook Organisation',
  trading: 'Storybook Trading Name',
  branch: 'Sydney',
  homeAccountId: 'storybook-account',
  abn: '12345678901',
  userAcceptedTermsOfUse: true,
  accountCreationCompleted: true,
  accountContactCompleted: true,
  currentTermsVersion: '1',
  organisationIsCompleted: true,
  isDefaultOrganisation: true,
  showBranchSelector: false,
};

const reportFailure = (
  action: () => Promise<unknown>,
  setResult: (value: string) => void,
) => {
  void action().then(
    () => {
      setResult('Action unexpectedly resolved');
    },
    (error: unknown) => {
      setResult(error instanceof Error ? error.message : 'Action rejected');
    },
  );
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isInvoiceTitleHideRule = (
  value: unknown,
): value is (values: Partial<PatternApprovalOrgAndContact>) => boolean =>
  typeof value === 'function';

const getInvoiceTitleHideRule = (fields: unknown) => {
  if (!isRecord(fields) || !isRecord(fields['invoiceContact'])) {
    return undefined;
  }

  const rule = fields['invoiceContact']['titleOther'];
  return isInvoiceTitleHideRule(rule) ? rule : undefined;
};

const PropsProbe = () => {
  const { instance } = useMsal();
  const [result, setResult] = useState('Ready');
  const orgProps = OrganisationAndContactProps(
    APPLICATION_ID,
    [],
    instance,
    accountDetails,
    [],
    'Pattern/type approval',
  );
  const documentsProps = supportingDocumentsProps(
    APPLICATION_ID,
    [],
    instance,
    accountDetails,
    [],
    'Pattern/type approval',
  );
  const hideOtherInvoiceTitle = getInvoiceTitleHideRule(orgProps.hidingFields);
  const invoiceTitleOtherVisibility =
    typeof hideOtherInvoiceTitle === 'function'
      ? [
          hideOtherInvoiceTitle({ invoiceContact: { title: Title.Other } }),
          hideOtherInvoiceTitle({ invoiceContact: { title: Title.Ms } }),
        ].join(',')
      : 'unavailable';

  return (
    <section>
      <output aria-label='TA props result'>{result}</output>
      <output aria-label='Invoice title visibility'>
        {invoiceTitleOtherVisibility}
      </output>
      <button
        type='button'
        onClick={() => {
          reportFailure(
            () => Promise.resolve(orgProps.onSaveAndNext?.({}, true)),
            setResult,
          );
        }}
      >
        Save organisation without accounts
      </button>
      <button
        type='button'
        onClick={() => {
          reportFailure(
            () => Promise.resolve(documentsProps.loadStepValues()),
            setResult,
          );
        }}
      >
        Load documents without accounts
      </button>
      <button
        type='button'
        onClick={() => {
          reportFailure(
            () => Promise.resolve(documentsProps.onSaveAndNext?.({}, true)),
            setResult,
          );
        }}
      >
        Save documents without accounts
      </button>
    </section>
  );
};

const meta = preview.meta({
  component: PropsProbe,
  decorators: [withPortalProviders],
  parameters: {
    portal: { authenticated: true },
  },
});

export const MissingAccounts = meta.story({
  play: async ({ canvas, userEvent }) => {
    const result = canvas.getByLabelText('TA props result');
    await expect(
      canvas.getByLabelText('Invoice title visibility'),
    ).toHaveTextContent('false,true');

    await userEvent.click(
      canvas.getByRole('button', {
        name: 'Save organisation without accounts',
      }),
    );
    await expect(result).toHaveTextContent(
      `There are no accounts available to save PA organisation and contact details. Id: ${APPLICATION_ID}`,
    );

    await userEvent.click(
      canvas.getByRole('button', { name: 'Load documents without accounts' }),
    );
    await expect(result).toHaveTextContent(
      `There are no accounts available to load PA supporting documents. Id: ${APPLICATION_ID}`,
    );

    await userEvent.click(
      canvas.getByRole('button', { name: 'Save documents without accounts' }),
    );
    await expect(result).toHaveTextContent(
      `There are no accounts available to save PA supporting documents. Id: ${APPLICATION_ID}`,
    );
  },
});
