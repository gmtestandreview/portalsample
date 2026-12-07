import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import type * as WebApiClient from '../../../../ClientApp/src/api/web-api-client';
import { YesNo } from '../../../../ClientApp/src/api/web-api-client';
import type { RequestForQuoteSummary as RequestForQuoteSummaryValues } from '../../../../ClientApp/src/api/web-api-client';
import type { AccountDetails } from '../../../../ClientApp/src/authentication/accountContext';
import { AccountStateCtx } from '../../../../ClientApp/src/authentication/accountContext';
import RhfForm from '../../../../ClientApp/src/components/forms/RhfForm';
import type { Hideable } from '../../../../ClientApp/src/components/forms/types';
import RequestForQuoteSummary from '../../../../ClientApp/src/routes/requestForQuote/requestForQuoteSummary';
import { resetMsalMock } from '../../helpers/mockMsal';
import { defined } from '../../helpers/defined';
import type { ClientMockOf } from '../../helpers/mockApiClient';
import {
  mockSummaryLookups,
  summaryFixtures,
  summaryHidden,
} from './summaryFixtures';

const clients = vi.hoisted(() => ({
  lookup: undefined as unknown as ClientMockOf<'getLookup'>,
}));

vi.mock(import('@azure/msal-react'), (async () => {
  const { msalReactModuleMock } = await import('../../helpers/mockMsal');

  return msalReactModuleMock() satisfies __ExactMockModule<__TestMockModule2>;
}) as unknown as __DynamicPartialMockFactory<__TestMockModule2>);

vi.mock(import('../../../../ClientApp/src/api/web-api-client'), (async (
  importOriginal: Parameters<__DynamicPartialMockFactory<__TestMockModule4>>[0],
) => {
  const { createClientMockFor, webApiClientModuleMock } =
    await import('../../helpers/mockApiClient');
  const original = await importOriginal<typeof WebApiClient>();

  clients.lookup = createClientMockFor('getLookup');

  return webApiClientModuleMock(original, {
    LookupClient: clients.lookup,
  }) satisfies __ExactMockModule<__TestMockModule4>;
}) as unknown as __DynamicPartialMockFactory<__TestMockModule4>);

vi.mock(
  import('../../../../ClientApp/src/instrumentation/AppLogger'),
  (() =>
    ({
      default: {
        error: vi.fn<(...args: unknown[]) => unknown>(),
        info: vi.fn<(...args: unknown[]) => unknown>(),
        verbose: vi.fn<(...args: unknown[]) => unknown>(),
      },
    }) satisfies __ExactMockModule<__TestMockModule5>) as unknown as __DynamicPartialMockFactory<__TestMockModule5>,
);

const REQUEST_ID = 'RFQ-1';

/** Stands in for the step an Edit button navigates to. */
const LocationProbe = () => <p>{useLocation().pathname}</p>;

const fixtureValues = (name: string): RequestForQuoteSummaryValues => {
  const found = summaryFixtures.find((fixture) => fixture.name === name);
  if (!found) throw new Error(`Missing fixture: ${name}`);
  return found.values;
};

interface RenderOptions {
  readonly isSubmitted?: boolean;
  /** Hide rules to apply instead of the wizard's. */
  readonly hidden?: Hideable;
  /** Renders without the wizard's hide rules, so nothing is hidden. */
  readonly noHidingRules?: boolean;
  /** The signed-in account; omitted means no account provider at all. */
  readonly account?: Partial<AccountDetails>;
}

/** Renders the page inside the RHF shell the wizard provides, once the lookups settle. */
const renderPage = async (
  values: RequestForQuoteSummaryValues,
  {
    isSubmitted = false,
    hidden = summaryHidden as Hideable,
    noHidingRules = false,
    account,
  }: RenderOptions = {},
) => {
  const page = (
    <RhfForm
      initialValues={values}
      {...(noHidingRules ? {} : { hidingFields: hidden })}
      onSubmit={() => undefined}
    >
      <RequestForQuoteSummary name='' isSubmitted={isSubmitted} />
    </RhfForm>
  );
  const result = render(
    <MemoryRouter initialEntries={[`/request-for-quote/${REQUEST_ID}/summary`]}>
      <Routes>
        <Route
          path='/request-for-quote/:id/summary'
          element={
            account ? (
              <AccountStateCtx.Provider
                value={{ details: account as AccountDetails }}
              >
                {page}
              </AccountStateCtx.Provider>
            ) : (
              page
            )
          }
        />
        <Route
          path='/request-for-quote/:id/:step'
          element={<LocationProbe />}
        />
      </Routes>
    </MemoryRouter>,
  );
  await result.findByText('Request details');
  return result;
};

const resetRequestForQuoteSummary = () => {
  cleanup();
  resetMsalMock();
  clients.lookup.methods.getLookup.mockReset();
  mockSummaryLookups(clients.lookup.methods.getLookup);
};

// function suite titles are required by vitest/prefer-describe-function-title.
describe(RequestForQuoteSummary, () => {
  it('shows both sections with the values held by the form', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    await renderPage(
      fixtureValues('fully populated with the principal contact'),
    );

    expect([
      screen.getByText('Acme Pty Ltd'),
      screen.getByText(/Acme Trading/),
      screen.getByText('Ada'),
      screen.getByText('Mettler'),
      screen.getByText('SN-0042'),
      screen.getByText('Balance'),
    ]).toHaveLength(6);
  });

  it('honours the wizard hiding rule for an empty branch name', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    await renderPage(fixtureValues('no branch or location name'));

    expect(screen.getByText('Acme Trading')).toBeInTheDocument();
    expect(screen.queryByText(/Sydney Branch/)).toBeNull();
  });

  it('shows the contact details unless principalContactHide says otherwise', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    const values = fixtureValues('fully populated with the principal contact');
    await renderPage(values, {
      hidden: {
        organisationAndContact: { principalContactHide: () => true },
      } as unknown as Hideable,
    });

    expect(screen.getByText('Acme Pty Ltd')).toBeInTheDocument();
    expect(screen.queryByText('Lovelace', { exact: false })).toBeNull();
  });

  it('copes with a form that carries no hiding rules', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    await renderPage(
      fixtureValues('fully populated with the principal contact'),
      {
        noHidingRules: true,
      },
    );

    expect(screen.getByText('Lovelace', { exact: false })).toBeInTheDocument();
  });

  it('describes the signed-in account holder under "Use my contact details"', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    await renderPage(
      fixtureValues('fully populated with the principal contact'),
      {
        account: {
          givenName: 'Margaret',
          familyName: 'Hamilton',
          email: 'margaret@example.com',
        },
      },
    );

    const descriptor = document.querySelector('#q-currentContact');

    expect(descriptor).toHaveTextContent('Margaret Hamilton');
    expect(descriptor).toHaveTextContent('margaret@example.com');
  });

  it('leaves the account holder out when the account has no name or email', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    await renderPage(
      fixtureValues('fully populated with the principal contact'),
      {
        account: { givenName: 'Margaret' },
      },
    );

    expect(document.querySelector('#q-currentContact')).toBeNull();
  });

  it('hides the serial number row when no serial number is available', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    const values = fixtureValues('no serial number');
    await renderPage({
      ...values,
      instrumentAndRequest: {
        ...values.instrumentAndRequest,
        hasSerialNumber: YesNo.No,
      },
    });

    expect(screen.queryByText('Serial number')).toBeNull();
  });

  it('offers review guidance and no back button while editable', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    await renderPage(
      fixtureValues('fully populated with the principal contact'),
    );

    expect(
      screen.getByText(/before you submit your request/i),
    ).toBeInTheDocument();
    expect(screen.queryByTestId('back-button')).toBeNull();
  });

  const renderEditableSummary = async () => {
    resetRequestForQuoteSummary();

    await renderPage(
      fixtureValues('fully populated with the principal contact'),
    );
  };

  it('organisation edit button leads to its form while editable', async () => {
    expect.hasAssertions();

    await renderEditableSummary();

    fireEvent.click(screen.getByRole('button', { name: 'Edit this section' }));

    expect(
      screen.getByText(
        `/request-for-quote/${REQUEST_ID}/organisation-and-contact`,
      ),
    ).toBeInTheDocument();
  });

  it('instrument edit button leads to its form while editable', async () => {
    expect.hasAssertions();

    await renderEditableSummary();
    fireEvent.click(
      screen.getByRole('button', { name: 'Instrument and Request' }),
    );
    fireEvent.click(
      defined(
        screen.getAllByRole('button', { name: 'Edit this section' }).at(1),
        'instrument edit button',
      ),
    );

    expect(
      screen.getByText(
        `/request-for-quote/${REQUEST_ID}/instrument-and-request`,
      ),
    ).toBeInTheDocument();
  });

  it('swaps guidance and Edit links for a back button once submitted', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    await renderPage(
      fixtureValues('fully populated with the principal contact'),
      {
        isSubmitted: true,
      },
    );

    expect(screen.queryByText(/before you submit your request/i)).toBeNull();
    expect(screen.queryByRole('button', { name: /edit/i })).toBeNull();

    const back = screen.getByTestId('back-button');

    expect(back).toHaveAttribute('href', '/dashboard');
    expect(within(back).getByText(/back to dashboard/i)).toBeInTheDocument();
    expect(screen.getByText('Acme Pty Ltd')).toBeInTheDocument();
  });

  it('uses an empty id in the edit links when the route carries no id', async () => {
    expect.hasAssertions();

    resetRequestForQuoteSummary();

    render(
      <MemoryRouter initialEntries={['/request-for-quote/summary']}>
        <Routes>
          <Route
            path='/request-for-quote/summary'
            element={
              <RhfForm
                initialValues={fixtureValues(
                  'fully populated with the principal contact',
                )}
                hidingFields={summaryHidden as Hideable}
                onSubmit={() => undefined}
              >
                <RequestForQuoteSummary name='' isSubmitted={false} />
              </RhfForm>
            }
          />
          <Route path='*' element={<LocationProbe />} />
        </Routes>
      </MemoryRouter>,
    );

    await screen.findByText('Request details');
    fireEvent.click(
      screen.getByRole('button', { name: 'Instrument and Request' }),
    );

    const editButtons = screen.getAllByRole('button', {
      name: 'Edit this section',
    });

    expect(editButtons).toHaveLength(2);

    fireEvent.click(defined(editButtons.at(0), 'first edit button'));

    // Empty id collapses the segment: no id sits between the base and the step.
    expect(
      screen.getByText(/^\/request-for-quote\/+organisation-and-contact$/),
    ).toBeInTheDocument();
  });
});
