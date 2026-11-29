'use client';
import {
  Button,
  GridList as AriaGridList,
  GridListItem as AriaGridListItem,
  GridListLoadMoreItem as AriaGridListLoadMoreItem,
  type GridListItemProps,
  type GridListProps,
  type GridListLoadMoreItemProps,
} from 'react-aria-components/GridList';
import { Checkbox } from '../Checkbox/Checkbox';
import { GripVertical } from '../NmiIcon';
import { ProgressCircle } from '../ProgressCircle/ProgressCircle';
import { omitUndefined } from '../../../utils/omitUndefined';
import './GridList.css';

/** Displays a collection of items in a selectable grid. */
export const GridList = <T,>({
  children,
  layout = 'grid',
  ...props
}: Readonly<GridListProps<T>>) => {
  return (
    <AriaGridList {...props} layout={layout}>
      {children}
    </AriaGridList>
  );
};

export const GridListItem = ({
  children,
  ...props
}: Readonly<
  Omit<GridListItemProps, 'children'> & {
    children?: React.ReactNode;
  }
>) => {
  const textValue = typeof children === 'string' ? children : undefined;
  return (
    <AriaGridListItem {...omitUndefined({ textValue })} {...props}>
      {({ selectionMode, selectionBehavior, allowsDragging }) => (
        <>
          {/* Add elements for drag and drop and selection. */}
          {allowsDragging && (
            <Button slot='drag'>
              <GripVertical size={16} />
            </Button>
          )}
          {selectionMode === 'multiple' && selectionBehavior === 'toggle' && (
            <Checkbox slot='selection' />
          )}
          {children}
        </>
      )}
    </AriaGridListItem>
  );
};

export const GridListLoadMoreItem = (
  props: Readonly<GridListLoadMoreItemProps>,
) => {
  return (
    <AriaGridListLoadMoreItem {...props}>
      <ProgressCircle isIndeterminate aria-label='Loading more...' />
    </AriaGridListLoadMoreItem>
  );
};

export {
  GridListSection,
  GridListHeader,
  Text,
} from 'react-aria-components/GridList';
