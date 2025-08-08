import styled from 'styled-components';
import { TabsContainer, Tab } from './style';

interface NavigationTabsProps {
  activeTab: string;
  tabs: string[];
  onTabChange: (tab: string) => void;
}

export default function NavigationTabs({ activeTab, tabs, onTabChange }: NavigationTabsProps) {
  return (
    <TabsContainer>
      {tabs.map((tab) => (
        <Tab
          key={tab}
          $active={activeTab === tab}
          onClick={() => onTabChange(tab)}
        >
          {tab}
        </Tab>
      ))}
    </TabsContainer>
  );
}
