import preview from '../../../../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { http, HttpResponse } from 'msw/http';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import ApplicationMessages from './appMessages';

const messagesEndpoint = '/api/request-for-pattern-approval/PA-1/app-messages';
const submitMessageEndpoint = '/api/request-for-pattern-approval/add-message';
const loadMessages = fn();
const postMessage = fn();

/**
 * `ApplicationMessages` is the "Messages" tab of the type-approval management surface.
 * It provides a rich-text composer (the `SlateEditor`) plus a paged thread of messages
 * between the applicant and NMI. The story loads an empty thread and exercises the composer.
 */
const meta = preview.meta({
  title: 'Routes/TypeApproval/Manage/ApplicationMessages',
  component: ApplicationMessages,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      initialEntries: ['/ta/PA-1/manage?tab=messages'],
      routePath: '/ta/:id/manage',
    },
  },
});

export const MessagesTab = meta.story({
  beforeEach({ msw }) {
    loadMessages.mockClear();
    postMessage.mockClear();
    msw.use(
      http.get(messagesEndpoint, () => {
        loadMessages();
        return HttpResponse.json({
          requestForPatternApprovalMessageDetails: {
            currentPage: 1,
            totalPages: 1,
            totalCount: 0,
            items: [],
          },
        });
      }),
      http.put(submitMessageEndpoint, () => {
        postMessage();
        return HttpResponse.json({});
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByText('No messages to display'),
    ).toBeVisible();
    await expect(
      canvas.getByRole('combobox', { name: 'Select your view' }),
    ).toBeEnabled();

    const getEditor = () =>
      canvas.getByRole('textbox', { name: 'Message NMI' });
    // click()/type() aim at the element centre, which is Slate's noneditable
    // placeholder, so the keystrokes are lost. Offset 0 targets the editable text.
    // Keystrokes sent before the caret is inside the editor are also dropped, so
    // retry the focus until the selection has landed there before typing.
    await waitFor(
      async () => {
        const editor = getEditor();
        editor.focus();
        await userEvent.pointer({
          target: editor,
          offset: 0,
          keys: '[MouseLeft]',
        });
        const anchor = globalThis.getSelection()?.anchorNode ?? null;

        await expect(anchor !== null && editor.contains(anchor)).toBe(true);
      },
      { timeout: 5000 },
    );
    await userEvent.keyboard('Hi');
    // Slate commits typed text through a deferred React render, so the
    // placeholder can still be in the DOM when keyboard() resolves under load.
    await waitFor(() => expect(getEditor()).toHaveTextContent('Hi'));

    await expect(await canvas.findByText(/^9\s*\//)).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /send/i }));
    await waitFor(() => expect(postMessage).toHaveBeenCalledOnce());
    await expect(await canvas.findByText(/^0\s*\//)).toBeVisible();
  },
});

export const MessagesWithMultipleSenders = meta.story({
  beforeEach({ msw }) {
    let requestCount = 0;
    msw.use(
      http.get(messagesEndpoint, () => {
        requestCount += 1;
        return HttpResponse.json({
          requestForPatternApprovalMessageDetails: {
            currentPage: requestCount === 1 ? 1 : 2,
            totalPages: 3,
            totalCount: 25,
            items: [
              {
                id: 'nmi-1',
                subject: 'Assessment update',
                body: '<p>Review is progressing.</p>',
                footer: 'The NMI team',
                avatar: 'NMI',
                senderName: 'NMI Officer',
                messageSent: '2026-11-01T10:00:00.000Z',
                messageRead: true,
              },
              {
                id: 'applicant-1',
                subject: 'Applicant reply',
                body: null,
                footer: null,
                senderName: 'Applicant',
                messageSent: null,
                messageRead: false,
              },
            ],
          },
        });
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByText('Assessment update')).toBeVisible();
    await expect(await canvas.findByText('Applicant reply')).toBeVisible();
    await expect(canvas.getByText('The NMI team')).toBeVisible();
    await expect(canvas.getByText('?')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Page 2' }));
    await expect(await canvas.findByText('Page 2 of 3')).toBeVisible();
  },
});

export const MessageViewFilters = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get(messagesEndpoint, () =>
        HttpResponse.json({
          requestForPatternApprovalMessageDetails: {
            currentPage: 1,
            totalPages: 1,
            totalCount: 0,
            items: [],
          },
        }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByText('No messages to display'),
    ).toBeVisible();
    const filter = canvas.getByRole('combobox', { name: 'Select your view' });
    await expect(filter).toBeEnabled();
    await userEvent.selectOptions(
      filter,
      canvas.getByRole('option', { name: 'NMI Messages' }),
    );
    await expect(filter).toHaveValue('ShowNmiMessages');
    await waitFor(() => expect(filter).toBeEnabled());
    await userEvent.selectOptions(
      filter,
      canvas.getByRole('option', { name: 'Portal Messages' }),
    );
    await expect(filter).toHaveValue('ShowPortalMessages');
  },
});

export const FailedMessageFetchSettlesThePage = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get(messagesEndpoint, () => new HttpResponse(null, { status: 500 })),
    );
  },
  play: async ({ canvas }) => {
    await waitFor(() =>
      expect(
        canvas.getByRole('combobox', { name: 'Select your view' }),
      ).toBeEnabled(),
    );
    await expect(canvas.queryByText('No messages to display')).toBeNull();
  },
});

export const FailedSendKeepsTheDraft = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get(messagesEndpoint, () =>
        HttpResponse.json({
          requestForPatternApprovalMessageDetails: {
            currentPage: 1,
            totalPages: 1,
            totalCount: 0,
            items: [],
          },
        }),
      ),
      http.put(
        submitMessageEndpoint,
        () => new HttpResponse(null, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    const editor = canvas.getByRole('textbox', { name: 'Message NMI' });
    await expect(
      await canvas.findByText('No messages to display'),
    ).toBeVisible();
    editor.focus();
    await userEvent.pointer({ target: editor, offset: 0, keys: '[MouseLeft]' });
    await userEvent.keyboard('Draft');
    await waitFor(() => expect(editor).toHaveTextContent('Draft'));
    await userEvent.click(canvas.getByRole('button', { name: /send/i }));
    await expect(editor).toHaveTextContent('Draft');
    await waitFor(() =>
      expect(
        canvas.getByRole('combobox', { name: 'Select your view' }),
      ).toBeEnabled(),
    );
  },
});

export const UnauthenticatedDraftDoesNotSubmit = meta.story({
  parameters: {
    portal: { authenticated: false },
  },
  beforeEach() {
    loadMessages.mockClear();
    postMessage.mockClear();
  },
  play: async ({ canvas, userEvent }) => {
    const editor = canvas.getByRole('textbox', { name: 'Message NMI' });
    editor.focus();
    await userEvent.pointer({ target: editor, offset: 0, keys: '[MouseLeft]' });
    await userEvent.keyboard('Draft without an account');
    await waitFor(() =>
      expect(editor).toHaveTextContent('Draft without an account'),
    );

    await userEvent.click(canvas.getByRole('button', { name: /send/i }));

    await expect(editor).toHaveTextContent('Draft without an account');
    await expect(postMessage).not.toHaveBeenCalled();
  },
});
