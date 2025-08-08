import styled from 'styled-components';
import { X } from 'lucide-react';
import Image from 'next/image';

interface SidebarProps {
  activeItem?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

const SidebarContainer = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== 'isOpen',
})<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 16rem;
  background-color: #FCFDFD;
  border-right: 1px solid ${({ theme }) => theme.colors.gray[200]};
  z-index: 50;
  transform: translateX(${({ isOpen }) => isOpen ? '0' : '-100%'});
  transition: transform ${({ theme }) => theme.transitions.normal};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    position: static;
    transform: none;
    z-index: auto;
  }
`;

const Overlay = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== 'isOpen',
})<{ isOpen: boolean }>`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 40;
  display: ${({ isOpen }) => isOpen ? 'block' : 'none'};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: none;
  }
`;

const SidebarContent = styled.div`
  padding: ${({ theme }) => theme.spacing[6]};
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
`;

const LogoIcon = styled.div`
  width: 2rem;
  height: 2rem;
  background-color: ${({ theme }) => theme.colors.primary[600]};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  
  span {
    color: ${({ theme }) => theme.colors.white};
    font-weight: bold;
    font-size: 0.875rem;
  }
`;

const LogoText = styled.span`
  font-weight: 600;
  font-size: 1.125rem;
  color: #1B2528;
  font-family: 'Public Sans', sans-serif;
`;

const CloseButton = styled.button`
  padding: ${({ theme }) => theme.spacing[1]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: background-color ${({ theme }) => theme.transitions.fast};
  color: #1B2528;
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.gray[100]};
  }
  
  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: none;
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[2]};
  margin-top: ${({ theme }) => theme.spacing[8]};
`;

const NavItem = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$active',
})<{ $active: boolean }>`
  padding: ${({ theme }) => theme.spacing[2]} ${({ theme }) => theme.spacing[3]};
  border-radius: 16px;
  cursor: pointer;
  font-weight: 500;
  transition: all ${({ theme }) => theme.transitions.fast};
  font-family: 'Public Sans', sans-serif;
  
  ${({ $active }) => $active ? `
    background-color: rgba(56, 103, 118, 0.16);
    color: #3A6C7B;
  ` : `
    color: #1B2528;
    
    &:hover {
      background-color: #f9fafb;
    }
  `}
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing[8]};
`;

export default function Sidebar({ activeItem = 'Dashboard', isOpen = true, onClose }: SidebarProps) {
  const menuItems = [
    { name: 'Dashboard', active: activeItem === 'Dashboard' },
    { name: 'Transactions', active: activeItem === 'Transactions' },
    { name: 'Reports', active: activeItem === 'Reports' },
    { name: 'Settings', active: activeItem === 'Settings' },
  ];

  return (
    <>
      <Overlay isOpen={isOpen} onClick={onClose} />
      
      <SidebarContainer isOpen={isOpen}>
        <SidebarContent>
          <HeaderRow>
            <Logo>
              <Image src={'/logo.svg'} alt='finctrack-logo' width={100} height={30} />
            </Logo>
            
            <CloseButton onClick={onClose}>
              <X size={20} />
            </CloseButton>
          </HeaderRow>
          
          <Nav>
            {menuItems.map((item) => (
              <NavItem key={item.name} $active={item.active}>
                {item.name}
              </NavItem>
            ))}
          </Nav>
        </SidebarContent>
      </SidebarContainer>
    </>
  );
}
