import preview from '../../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import SearchBox from './searchBox';

/**
 * `SearchBox` is the dashboard keyword search field. It keeps local input state,
 * exposes a clear affordance once text is entered, and submits the term on Enter (or
 * clears it when emptied). It is purely presentational — submission is delegated to
 * the `onSearchSubmit` callback.
 */
const meta = preview.meta({
  component: SearchBox,
  parameters: {
    layout: 'padded',
  },
  args: {
    onSearchSubmit: fn(),
    placeholder: 'Search manufacturer, model, serial',
  },
});

export const Empty = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('searchbox')).toBeVisible();
    // No clear button until there is a value.
    await expect(canvas.queryByTestId('clear-search-button')).toBeNull();
  },
});

export const TypeAndSubmit = meta.story({
  play: async ({ canvas, args, userEvent }) => {
    const input = canvas.getByRole('searchbox');
    await userEvent.type(input, 'Keysight');

    // Clear button appears once a value is present.
    await expect(canvas.getByTestId('clear-search-button')).toBeVisible();

    await userEvent.keyboard('{Enter}');

    await expect(args.onSearchSubmit).toHaveBeenCalledWith('Keysight');
  },
});

export const Prefilled = meta.story({
  args: {
    initialSearchValue: 'Fluke',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('searchbox')).toHaveValue('Fluke');
    await expect(canvas.getByTestId('clear-search-button')).toBeVisible();
  },
});

export const ClearKeywordButton = meta.story({
  args: { initialSearchValue: 'Fluke', onSearchSubmit: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Clear keyword' }),
    );

    await expect(input).toHaveValue('');
    await expect(input).toHaveFocus();
    await expect(args.onSearchSubmit).toHaveBeenCalledTimes(1);
    await expect(args.onSearchSubmit).toHaveBeenCalledWith(undefined);
  },
});

export const DeleteKeyword = meta.story({
  args: { initialSearchValue: 'Fluke', onSearchSubmit: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox');
    await userEvent.clear(input);

    await expect(input).toHaveValue('');
    await expect(
      canvas.queryByRole('button', { name: 'Clear keyword' }),
    ).toBeNull();
    await expect(args.onSearchSubmit).toHaveBeenCalledTimes(1);
    await expect(args.onSearchSubmit).toHaveBeenCalledWith(undefined);
  },
});
