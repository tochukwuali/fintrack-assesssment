import { Avatar } from "@/components/ui/Avatar";
import styled from "styled-components";

export const UserInfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const UsersSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
`;

export const AvatarGroup = styled.div`
  display: flex;
  margin-right: 0.5rem;
`;

export const StyledAvatar = styled(Avatar)<{ $index: number }>`
  margin-left: ${({ $index }) => $index > 0 ? '-0.5rem' : '0'};
  border: 2px solid white;
  z-index: ${({ $index }) => 10 - $index};
`;

export const UserText = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gray[600]};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: 'Public Sans', sans-serif;
  
  .desktop-text {
    display: none;
    
    @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
      display: inline;
    }
  }
  
  .mobile-text {
    display: inline;
    
    @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
      display: none;
    }
  }
`;

export const ActionsSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const CircularButton = styled.button`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.gray[300]};
  background-color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${({ theme }) => theme.transitions.fast};
  color: ${({ theme }) => theme.colors.gray[600]};
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.gray[50]};
    border-color: ${({ theme }) => theme.colors.gray[400]};
  }
`;