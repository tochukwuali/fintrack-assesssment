import styled from 'styled-components';
import { Button } from '../ui/Button';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/Avatar';
import { MoreHorizontal } from 'lucide-react';
import { mockUsers } from '@/data/mockData';

interface User {
  name: string;
  initials: string;
  color: string;
  image?: string;
}

interface UserInfoProps {
  users?: User[];
  additionalCount?: number;
  onShareClick?: () => void;
}

const UserInfoContainer = styled.div`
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

const UsersSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
`;

const AvatarGroup = styled.div`
  display: flex;
  margin-right: 0.5rem;
`;

const StyledAvatar = styled(Avatar)<{ $index: number }>`
  margin-left: ${({ $index }) => $index > 0 ? '-0.5rem' : '0'};
  border: 2px solid white;
  z-index: ${({ $index }) => 10 - $index};
`;

const UserText = styled.span`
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

const ActionsSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const CircularButton = styled.button`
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

export default function UserInfo({ 
  users = mockUsers, 
  additionalCount = 12, 
  onShareClick 
}: UserInfoProps) {
  return (
    <UserInfoContainer>
      <UsersSection>
        <AvatarGroup>
          {users.slice(0, 4).map((user, index) => (
            <StyledAvatar key={index} $index={index}>
              <AvatarImage src={user.image || "/placeholder-user.jpg"} alt={user.name} />
              <AvatarFallback $bgColor={user.color}>
                {user.initials}
              </AvatarFallback>
            </StyledAvatar>
          ))}
        </AvatarGroup>
        <UserText>
          <span className="desktop-text">
            {users.map(u => u.name).join(', ')} +{additionalCount} others
          </span>
          <span className="mobile-text">
            {users.length + additionalCount} members
          </span>
        </UserText>
      </UsersSection>
      
      <ActionsSection>
        <Button variant="primary" onClick={onShareClick}>
          Share
        </Button>
        <CircularButton>
          <MoreHorizontal size={16} />
        </CircularButton>
      </ActionsSection>
    </UserInfoContainer>
  );
}
