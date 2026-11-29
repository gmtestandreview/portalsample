'use client';
import {
  Button,
  Tree as AriaTree,
  TreeItem as AriaTreeItem,
  TreeItemContent as AriaTreeItemContent,
  type TreeItemContentProps,
  type TreeItemContentRenderProps,
  type TreeItemProps as AriaTreeItemProps,
  type TreeProps,
  TreeLoadMoreItem as AriaTreeLoadMoreItem,
  type TreeLoadMoreItemProps,
  TreeSection as AriaTreeSection,
  TreeHeader as AriaTreeHeader,
} from 'react-aria-components/Tree';
import { ChevronRight, GripVertical } from '../NmiIcon';
import { Checkbox } from '../Checkbox/Checkbox';
import { ProgressCircle } from '../ProgressCircle/ProgressCircle';
import './Tree.css';

/** Displays hierarchical items in an accessible tree. */
export const Tree = <T,>(props: Readonly<TreeProps<T>>) => {
  return <AriaTree {...props} />;
};

export const TreeItemContent = (
  props: Readonly<
    Omit<TreeItemContentProps, 'children'> & { children?: React.ReactNode }
  >,
) => {
  return (
    <AriaTreeItemContent>
      {({
        selectionBehavior,
        selectionMode,
        allowsDragging,
      }: TreeItemContentRenderProps) => (
        <>
          {allowsDragging && (
            <Button slot='drag'>
              <GripVertical size={16} />
            </Button>
          )}
          {selectionBehavior === 'toggle' && selectionMode !== 'none' && (
            <Checkbox slot='selection' />
          )}
          <Button slot='chevron'>
            <ChevronRight />
          </Button>
          {props.children}
        </>
      )}
    </AriaTreeItemContent>
  );
};

export interface TreeItemProps extends Partial<AriaTreeItemProps> {
  title?: React.ReactNode;
}

export const TreeItem = (props: Readonly<TreeItemProps>) => {
  const textValue = typeof props.title === 'string' ? props.title : '';
  return (
    <AriaTreeItem textValue={textValue} {...props}>
      {props.title != null ? (
        <>
          <TreeItemContent>{props.title}</TreeItemContent>
          {props.children}
        </>
      ) : (
        props.children
      )}
    </AriaTreeItem>
  );
};

export const TreeLoadMoreItem = (props: Readonly<TreeLoadMoreItemProps>) => {
  return (
    <AriaTreeLoadMoreItem {...props}>
      <ProgressCircle isIndeterminate aria-label='Loading more...' />
    </AriaTreeLoadMoreItem>
  );
};

export const TreeSection = (
  props: Readonly<React.ComponentProps<typeof AriaTreeSection>>,
) => {
  return <AriaTreeSection {...props} />;
};

export const TreeHeader = (
  props: Readonly<React.ComponentProps<typeof AriaTreeHeader>>,
) => {
  return <AriaTreeHeader {...props} />;
};
