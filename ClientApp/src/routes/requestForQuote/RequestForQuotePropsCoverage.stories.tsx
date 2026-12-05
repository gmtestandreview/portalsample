import { useMsal } from '@azure/msal-react';
import { useState } from 'react';
import { expect, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { ErrorType } from '../../components/forms/WizardForm/types';
import {
  defaultAccountDetails,
  withPortalProviders,
} from '../../storybook/storybookHarness';
import { createOrganisationAndContactCommonProps } from '../common/organisationAndContactCommonProps';
import { loadRequestForQuoteStep } from './stepPropsHelpers';
import {
  requestForQuoteSummaryProps,
  viewRequestForQuoteSummaryProps,
} from './summaryProps';

type ProbeValues = Record<string, string | undefined>;

const routePropsLabel = (
  accounts: ReturnType<typeof useMsal>['accounts'],
  instance: ReturnType<typeof useMsal>['instance'],
) => {
  const saveStep = () => () => Promise.resolve();
  const commonProps = createOrganisationAndContactCommonProps<ProbeValues>({
    id: 'RFQ-1',
    accounts,
    instance,
    accountDetails: defaultAccountDetails,
    bannerTitle: 'Request for quote',
    validateSoft: undefined,
    saveStep,
  });
  const editable = requestForQuoteSummaryProps(
    'RFQ-1',
    accounts,
    instance,
    defaultAccountDetails,
    [],
    'Request for quote',
  );
  const submitted = viewRequestForQuoteSummaryProps(
    'RFQ-1',
    accounts,
    instance,
    defaultAccountDetails,
    [],
    'Request for quote',
  );
  const redirect =
    commonProps.getRedirectionLocationOnError?.(500, ErrorType.Load) ?? '';
  const summaryRedirect =
    editable.getRedirectionLocationOnError?.(500, ErrorType.Load) ?? '';
  const submittedRedirect =
    submitted.getRedirectionLocationOnError?.(500, ErrorType.Load) ?? '';
  return `${redirect}|${editable.title}|${submitted.title}|${summaryRedirect}|${submittedRedirect}`;
};

const requestForQuoteStepError = async (
  instance: ReturnType<typeof useMsal>['instance'],
) => {
  const loader = loadRequestForQuoteStep<ProbeValues>(
    'RFQ-1',
    [],
    instance,
    () => Promise.resolve({}),
  );
  try {
    await loader();
  } catch (error) {
    return error instanceof Error ? error.message : 'Unknown error';
  }
  return '';
};

const requestForQuoteStepHandlerResults = async (
  accounts: ReturnType<typeof useMsal>['accounts'],
  instance: ReturnType<typeof useMsal>['instance'],
) => {
  const handledLoader = loadRequestForQuoteStep<ProbeValues>(
    'RFQ-1',
    accounts,
    instance,
    () => Promise.reject(new Error('load failed')),
    () => ({ fallback: 'loaded' }),
  );
  const unhandledLoader = loadRequestForQuoteStep<ProbeValues>(
    'RFQ-1',
    accounts,
    instance,
    () => Promise.reject(new Error('load failed')),
  );
  const handled = await handledLoader();
  let unhandledError = '';
  try {
    await unhandledLoader();
  } catch (error) {
    unhandledError = error instanceof Error ? error.message : 'Unknown error';
  }
  return `${handled.stepValues['fallback'] ?? ''}|${unhandledError}`;
};

const runRoutePropsProbes = async (
  accounts: ReturnType<typeof useMsal>['accounts'],
  instance: ReturnType<typeof useMsal>['instance'],
) =>
  `${routePropsLabel(accounts, instance)}|${await requestForQuoteStepError(instance)}|${await requestForQuoteStepHandlerResults(accounts, instance)}`;

const RequestForQuotePropsProbe = () => {
  const { accounts, instance } = useMsal();
  const [result, setResult] = useState('');
  const runProbes = () => {
    void runRoutePropsProbes(accounts, instance).then(setResult);
  };

  return (
    <>
      <button type='button' onClick={runProbes}>
        Run route props cases
      </button>
      <output>{result}</output>
    </>
  );
};

const meta = preview.meta({
  component: RequestForQuotePropsProbe,
  decorators: [withPortalProviders],
});

export const RoutePropsExposeTheirFallbacks = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Run route props cases' }),
    );
    await waitFor(() =>
      expect(canvas.getByRole('status')).toHaveTextContent(
        '/not-found|Summary and submit|Summary|/not-found|/not-found|There was an error retrieving your details.|loaded|load failed',
      ),
    );
  },
});
