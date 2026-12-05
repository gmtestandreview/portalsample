import preview from '../../../../.storybook/preview';
import { useState } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import CustomPagination from './index';
import useVisiblePageRange, {
  getServerViewportWidth,
} from './useVisiblePageRange';

const PaginationStory = ({
  totalPages,
  startPage = 1,
}: {
  totalPages: number;
  startPage?: number;
}) => {
  const [currentPage, setCurrentPage] = useState(startPage);

  return (
    <div className='py-4'>
      <CustomPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        containerClassName='d-flex justify-content-center'
      />
    </div>
  );
};

const VisiblePageRangeProbe = () => {
  const visibleRange = useVisiblePageRange(9);
  const setViewportWidth = (width: number | undefined) => {
    Object.defineProperty(globalThis, 'innerWidth', {
      configurable: true,
      value: width,
    });
    globalThis.dispatchEvent(new Event('resize'));
  };

  return (
    <>
      <output data-testid='visible-page-range'>{visibleRange}</output>
      {[1000, 800, 700, 500, undefined].map((width) => (
        <button
          key={String(width)}
          type='button'
          onClick={() => {
            setViewportWidth(width);
          }}
        >
          Set width {String(width)}
        </button>
      ))}
    </>
  );
};

const meta = preview.meta({
  component: CustomPagination,
  parameters: {
    layout: 'centered',
  },
});

export const MidRange = meta.story({
  args: {
    currentPage: 6,
    totalPages: 12,
    onPageChange: fn(),
  },
  render: () => <PaginationStory totalPages={12} startPage={6} />,
});

export const SinglePageHidden = meta.story({
  args: {
    currentPage: 1,
    totalPages: 1,
    onPageChange: fn(),
  },
  render: () => <PaginationStory totalPages={1} />,
});

export const FirstPage = meta.story({
  args: {
    currentPage: 1,
    totalPages: 12,
    onPageChange: fn(),
  },
  render: () => <PaginationStory totalPages={12} startPage={1} />,
  play: async ({ canvas }) => {
    const pageText = canvas.getByText(/page 1 of 12/i);

    await expect(pageText).toBeVisible();

    await expect(canvas.getByTitle('Go to first page')).toHaveClass('d-none');
  },
});

export const LastPage = meta.story({
  args: {
    currentPage: 12,
    totalPages: 12,
    onPageChange: fn(),
  },
  render: () => <PaginationStory totalPages={12} startPage={12} />,
  play: async ({ canvas }) => {
    const pageText = canvas.getByText(/page 12 of 12/i);

    await expect(pageText).toBeVisible();

    // Last link hidden at last page
    await expect(canvas.getByTitle('Go to last page')).toHaveClass('d-none');
  },
});

export const CustomStyleVariant = meta.story({
  args: {
    currentPage: 3,
    totalPages: 8,
    onPageChange: fn(),
  },
  render: () => <PaginationStory totalPages={8} startPage={3} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('Page 3 of 8')).toBeVisible();

    const page4Btn = canvas.getByRole('button', { name: /page 4/i });
    await userEvent.click(page4Btn);

    await expect(canvas.getByText(/page 4 of 8/i)).toBeVisible();
  },
});

export const NavigateWithBoundaryControls = meta.story({
  args: {
    currentPage: 15,
    totalPages: 30,
    onPageChange: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const controls = [
      ['Go to first page', 1],
      ['Go back a page', 14],
      ['Go forward a page', 16],
      ['Go to last page', 30],
    ] as const;

    for (const [title, page] of controls) {
      await userEvent.click(canvas.getByTitle(title));
      await expect(args.onPageChange).toHaveBeenLastCalledWith(page);
    }
  },
});

export const ResponsivePageRange = meta.story({
  args: {
    currentPage: 6,
    totalPages: 24,
    onPageChange: fn(),
  },
  render: () => <VisiblePageRangeProbe />,
  play: async ({ canvas, userEvent }) => {
    const initialWidth = globalThis.innerWidth;
    await expect(getServerViewportWidth()).toBe(0);
    const resizeTo = async (width: number | undefined, range: number) => {
      await userEvent.click(
        canvas.getByRole('button', { name: `Set width ${String(width)}` }),
      );
      await waitFor(() =>
        expect(canvas.getByTestId('visible-page-range')).toHaveTextContent(
          String(range),
        ),
      );
    };

    try {
      await resizeTo(1000, 10);
      await resizeTo(800, 7);
      await resizeTo(700, 5);
      await resizeTo(500, 3);
      await resizeTo(undefined, 9);
    } finally {
      Object.defineProperty(globalThis, 'innerWidth', {
        configurable: true,
        value: initialWidth,
      });
    }
  },
});
