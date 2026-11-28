'use client';
import { orIfEmpty } from '../../../utils/orIfEmpty';
import { Check, ChevronRight, Dot } from '../NmiIcon';
import {
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  MenuSection as AriaMenuSection,
  MenuTrigger as AriaMenuTrigger,
  SubmenuTrigger as AriaSubmenuTrigger,
  type MenuItemProps,
  type MenuProps,
  type MenuSectionProps,
  type MenuTriggerProps,
  type SubmenuTriggerProps,
} from 'react-aria-components/Menu';
import { Popover } from '../Popover/Popover';
import { Text } from '../Content/Content';
import type React from 'react';
import { omitUndefined } from '../../../utils/omitUndefined';
import './Menu.css';

export const MenuTrigger = (props: Readonly<MenuTriggerProps>) => {
  const [trigger, menu] = props.children as unknown as [
    React.ReactElement,
    React.ReactElement,
  ];
  return (
    <AriaMenuTrigger {...props}>
      {trigger}
      <Popover>{menu}</Popover>
    </AriaMenuTrigger>
  );
};

export const Menu = <T,>(props: Readonly<MenuProps<T>>) => {
  return <AriaMenu {...props}>{props.children}</AriaMenu>;
};

export const MenuItem = (
  props: Readonly<
    Omit<MenuItemProps, 'children'> & { children?: React.ReactNode }
  >,
) => {
  const textValue = orIfEmpty(
    props.textValue,
    typeof props.children === 'string' ? props.children : undefined,
  );
  return (
    <AriaMenuItem {...props} {...omitUndefined({ textValue })}>
      {({ hasSubmenu, isSelected, selectionMode }) => (
        <>
          {isSelected && selectionMode === 'multiple' ? <Check /> : null}
          {isSelected && selectionMode === 'single' ? <Dot /> : null}
          {typeof props.children === 'string' ? (
            <Text slot='label'>{props.children}</Text>
          ) : (
            props.children
          )}
          {hasSubmenu && <ChevronRight />}
        </>
      )}
    </AriaMenuItem>
  );
};

export const MenuSection = <T,>(props: Readonly<MenuSectionProps<T>>) => {
  return <AriaMenuSection {...props} />;
};

export const SubmenuTrigger = (props: Readonly<SubmenuTriggerProps>) => {
  const [trigger, menu] = props.children as unknown as [
    React.ReactElement,
    React.ReactElement,
  ];
  return (
    <AriaSubmenuTrigger {...props}>
      {trigger}
      <Popover hideArrow offset={-2} crossOffset={-4}>
        {menu}
      </Popover>
    </AriaSubmenuTrigger>
  );
};

export { Text };

export { Header, Separator, Keyboard } from 'react-aria-components/Menu';
