import type { IPublicClientApplication } from '@azure/msal-browser';
import type { RequestForQuoteDetails } from '@/api/web-api-client';
import { vi } from 'vitest';

const viewPdfQuoteMocks = vi.hoisted(() => ({
  acquireTokenSilent: vi.fn<IPublicClientApplication['acquireTokenSilent']>(),
}));

export const acquireTokenSilentMock = viewPdfQuoteMocks.acquireTokenSilent;

export const mockQuotationData = {
  crmQuoteRequestId: 'Q-001',
  quoteRequestStatus: 'Offered',
} as unknown as RequestForQuoteDetails;

vi.mock(import('@azure/msal-react'), async () => {
  const { createMockMsalReactModule } =
    await import('../../helpers/mockMsalReactModule');
  return createMockMsalReactModule(
    viewPdfQuoteMocks.acquireTokenSilent,
  ) satisfies Partial<__TestMockModule2>;
});

vi.mock(import('@/instrumentation/AppLogger'), async () => {
  const { fullAppLoggerModule } =
    await import('../../helpers/commonModuleMocks');
  const moduleMock = fullAppLoggerModule();
  return moduleMock satisfies Partial<__TestMockModule5>;
});
