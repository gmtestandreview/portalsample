import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import type { MouseEventHandler } from 'react';
import { describe, expect, it, vi } from 'vitest';
import Actions from '../../../ClientApp/src/components/Actions';

describe(Actions, () => {
  it('uses an item callback before the fallback callback', async () => {
    expect.assertions(3);

    const itemCallback = vi.fn<MouseEventHandler<HTMLButtonElement>>();
    const fallbackCallback = vi.fn<MouseEventHandler<HTMLButtonElement>>();

    render(
      <MemoryRouter>
        <Actions
          id='request-actions'
          dropDownActions={[
            { action: 'edit', text: 'Edit request', onClick: itemCallback },
            { action: 'copy', text: 'Copy request' },
          ]}
          onItemClick={fallbackCallback}
        />
      </MemoryRouter>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Edit request' }),
    );

    expect(itemCallback).toHaveBeenCalledExactlyOnceWith(expect.anything());
    expect(fallbackCallback).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Copy request' }),
    );

    expect(fallbackCallback).toHaveBeenCalledExactlyOnceWith(expect.anything());
  });

  it('navigates to a routed action and calls its callback', async () => {
    expect.assertions(2);

    const routeCallback = vi.fn<MouseEventHandler<HTMLButtonElement>>();

    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route
            path='/'
            element={
              <Actions
                id='report-actions'
                as='icon'
                align='end'
                buttonAriaTitle='for report'
                dropDownActions={[
                  {
                    action: 'view',
                    text: 'View report',
                    route: '/reports/123',
                    onClick: routeCallback,
                  },
                ]}
              />
            }
          />
          <Route path='/reports/123' element={<h1>Report details</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    await userEvent.click(
      screen.getByRole('button', { name: 'Actions for report' }),
    );
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'View report' }),
    );

    expect(routeCallback).toHaveBeenCalledExactlyOnceWith(expect.anything());
    expect(
      screen.getByRole('heading', { name: 'Report details' }),
    ).toBeVisible();
  });

  it('does not create a button id from an omitted id prop', () => {
    expect.assertions(1);

    render(
      <MemoryRouter>
        <Actions dropDownActions={[]} />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: 'Actions' })).not.toHaveAttribute(
      'id',
      'actions-dropdown-button-undefined',
    );
  });
});
