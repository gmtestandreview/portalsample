'use client';
import { orIfEmpty } from '../../../utils/orIfEmpty';
import {
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  ListBoxSection as AriaListBoxSection,
  ListBoxLoadMoreItem as AriaListBoxLoadMoreItem,
  type ListBoxItemProps,
  type ListBoxLoadMoreItemProps,
  type ListBoxProps,
  type ListBoxSectionProps,
} from 'react-aria-components/ListBox';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import { Check } from '../NmiIcon';
import { Text } from '../Content/Content';
import { ProgressCircle } from '../ProgressCircle/ProgressCircle';
import { omitUndefined } from '../../../utils/omitUndefined';
import './ListBox.css';

/** Displays a selectable list of items. */
export const ListBox = <T,>({
  children,
  ...props
}: Readonly<ListBoxProps<T>>) => {
  return <AriaListBox {...props}>{children}</AriaListBox>;
};

export const ListBoxItem = (props: Readonly<ListBoxItemProps>) => {
  const textValue = orIfEmpty(
    props.textValue,
    typeof props.children === 'string' ? props.children : undefined,
  );
  return (
    <AriaListBoxItem {...props} {...omitUndefined({ textValue })}>
      {composeRenderProps(props.children, (children) =>
        typeof children === 'string' ? (
          <Text slot='label'>{children}</Text>
        ) : (
          children
        ),
      )}
    </AriaListBoxItem>
  );
};

export const ListBoxSection = <T,>(props: Readonly<ListBoxSectionProps<T>>) => {
  return <AriaListBoxSection {...props} />;
};

export const ListBoxLoadMoreItem = (
  props: Readonly<ListBoxLoadMoreItemProps>,
) => {
  return (
    <AriaListBoxLoadMoreItem {...props}>
      <ProgressCircle isIndeterminate aria-label='Loading more...' />
    </AriaListBoxLoadMoreItem>
  );
};

export const DropdownListBox = <T,>(props: Readonly<ListBoxProps<T>>) => {
  return <AriaListBox {...props} className='dropdown-listbox' />;
};

export const DropdownItem = (props: Readonly<ListBoxItemProps>) => {
  const textValue = orIfEmpty(
    props.textValue,
    typeof props.children === 'string' ? props.children : undefined,
  );
  return (
    <ListBoxItem
      {...props}
      {...omitUndefined({ textValue })}
      className='dropdown-item'
    >
      {composeRenderProps(props.children, (children, { isSelected }) => (
        <>
          {isSelected && <Check />}
          {typeof children === 'string' ? (
            <Text slot='label'>{children}</Text>
          ) : (
            children
          )}
        </>
      ))}
    </ListBoxItem>
  );
};

export { Text };

export { Header } from 'react-aria-components/ListBox';
