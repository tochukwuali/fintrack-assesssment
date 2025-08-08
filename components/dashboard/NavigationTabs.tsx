import styled from 'styled-components';

interface NavigationTabsProps {
  activeTab: string;
  tabs: string[];
  onTabChange: (tab: string) => void;
}

const TabsContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing[6]};
  margin-bottom: ${({ theme }) => theme.spacing[6]};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray[200]};
`;

const Tab = styled.button.withConfig({
  shouldForwardProp: (prop) => prop !== '$active',
})<{ $active: boolean }>`
  padding-bottom: ${({ theme }) => theme.spacing[2]};
  font-weight: 500;
  font-family: 'Public Sans', sans-serif;
  background: none;
  border: none;
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  position: relative;
  
  color: ${({ $active }) => $active ? '#437D8E' : '#6b7280'};
  border-bottom: ${({ $active }) => $active ? '2px solid #437D8E' : 'none'};
  
  &:hover {
    color: ${({ $active }) => $active ? '#437D8E' : '#374151'};
  }
`;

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
