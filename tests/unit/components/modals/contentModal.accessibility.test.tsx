import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ContentModal from '@/components/modals/ContentModal';

/**
 * `ContentModal` hardcodes `id='modal-content'` on its title and points every
 * instance's `aria-labelledby` at that same literal. A single open modal
 * resolves it to its own title, which is why the nominal case below passes and
 * why the defect stayed invisible.
 *
 * `Footer` mounts three instances. Whenever two have DOM at once - two flags
 * set, or one closing while the next opens - the id collides, every dialog
 * resolves its name to whichever `#modal-content` is first in document order,
 * and two of the three modals report the wrong accessible name.
 *
 * Task C6 Step 2 acceptance:
 *   duplicate active modal label IDs = 0
 *   matching active dialog for expected accessible name = 1
 */

const TERMS = 'Portal Terms of Use';
const PRIVACY = 'Privacy collection statement';

const renderTwoOpenModals = () =>
  render(
    <>
      <ContentModal
        showModal
        onCancelModal={vi.fn<() => void>()}
        modalTitle={TERMS}
        modalBody={<p>Terms body content.</p>}
      />
      <ContentModal
        showModal
        onCancelModal={vi.fn<() => void>()}
        modalTitle={PRIVACY}
        modalBody={<p>Privacy body content.</p>}
      />
    </>,
  );

describe('contentModal accessibility', () => {
  it('names the dialog from the visible modal title', async () => {
    expect.hasAssertions();

    render(
      <ContentModal
        showModal
        onCancelModal={vi.fn<() => void>()}
        modalTitle='Accessible modal title'
        modalBody={<p>Modal body content.</p>}
      />,
    );

    const dialog = await screen.findByRole('dialog', {
      name: 'Accessible modal title',
    });
    const title = await screen.findByRole('heading', {
      name: 'Accessible modal title',
    });

    expect(dialog).toHaveAttribute('aria-labelledby', title.id);
  });

  it('gives each open instance a distinct title id', async () => {
    expect.hasAssertions();

    renderTwoOpenModals();

    const dialogs = await screen.findAllByTestId('content-modal');
    const labelIds = dialogs.map((dialog) =>
      dialog.getAttribute('aria-labelledby'),
    );

    expect(new Set(labelIds).size).toBe(dialogs.length);
  });

  it('leaves no duplicate label id across concurrently open dialogs', async () => {
    expect.hasAssertions();

    renderTwoOpenModals();

    const labelIds = (await screen.findAllByTestId('content-modal')).map(
      (dialog) => dialog.getAttribute('aria-labelledby'),
    );

    expect(new Set(labelIds).size).toBe(labelIds.length);
  });

  it('names each concurrently open dialog from its own title', async () => {
    expect.hasAssertions();

    renderTwoOpenModals();

    const dialogs = await screen.findAllByTestId('content-modal');
    const namedDialogs = dialogs.map((dialog) => {
      const titleId = dialog.getAttribute('aria-labelledby');
      return titleId
        ? globalThis.document.getElementById(titleId)?.textContent
        : null;
    });

    expect(namedDialogs).toStrictEqual([TERMS, PRIVACY]);
  });
});
