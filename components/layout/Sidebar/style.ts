import styled from "styled-components";

export const SidebarContainer = styled.div.withConfig({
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

export const Overlay = styled.div.withConfig({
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

export const SidebarContent = styled.div`
  padding: ${({ theme }) => theme.spacing[6]};
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
`;

export const LogoIcon = styled.div`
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

export const LogoText = styled.span`
  font-weight: 600;
  font-size: 1.125rem;
  color: #1B2528;
  font-family: 'Public Sans', sans-serif;
`;

export const CloseButton = styled.button`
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

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[2]};
  margin-top: ${({ theme }) => theme.spacing[8]};
`;

export const NavItem = styled.div.withConfig({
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

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing[8]};
`;