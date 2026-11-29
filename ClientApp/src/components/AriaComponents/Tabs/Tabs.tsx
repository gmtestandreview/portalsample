'use client';
import {
  Tabs as RACTabs,
  TabList as RACTabList,
  type TabListProps,
  type TabProps,
  Tab as RACTab,
  type TabsProps,
  TabPanels as RACTabPanels,
  type TabPanelProps,
  TabPanel as RACTabPanel,
  SelectionIndicator,
  type TabPanelsProps,
} from 'react-aria-components/Tabs';
import { composeRenderProps } from 'react-aria-components/composeRenderProps';
import './Tabs.css';

/** Organizes related content into selectable tabs. */
export const Tabs = (props: Readonly<TabsProps>) => {
  return <RACTabs {...props} />;
};

export const TabList = <T,>(props: Readonly<TabListProps<T>>) => {
  return <RACTabList {...props} />;
};

export const Tab = (props: Readonly<TabProps>) => {
  return (
    <RACTab {...props}>
      {composeRenderProps(props.children, (children) => (
        <>
          {children}
          <SelectionIndicator />
        </>
      ))}
    </RACTab>
  );
};

export const TabPanels = <T,>(props: Readonly<TabPanelsProps<T>>) => {
  return <RACTabPanels {...props} />;
};

export const TabPanel = (props: Readonly<TabPanelProps>) => {
  return <RACTabPanel {...props} />;
};
