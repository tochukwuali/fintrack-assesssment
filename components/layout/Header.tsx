import styled from 'styled-components';
import { useState, useRef, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Menu, Search, LayoutGrid, ChevronDown, X } from 'lucide-react';

interface HeaderProps {
  title: string;
  status?: string;
  onMenuClick?: () => void;
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

const HeaderContainer = styled.header`
  background-color: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray[200]};
  padding: ${({ theme }) => theme.spacing[4]} ${({ theme }) => theme.spacing[6]};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: ${({ theme }) => theme.spacing[4]};
  }
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[4]};
  min-width: 0;
  flex: 1;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    gap: ${({ theme }) => theme.spacing[2]};
  }
`;

const TitleSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  min-width: 0;
`;

const Title = styled.h1`
  font-size: 1.25rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 0;
  font-family: 'Public Sans', sans-serif;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: 1.125rem;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[4]};
  position: relative;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    gap: ${({ theme }) => theme.spacing[2]};
  }
`;

const SearchContainer = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$isOpen',
})<{ $isOpen: boolean }>`
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.gray[300]};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  transition: all 0.3s ease-in-out;
  z-index: 10;
  
  width: ${({ $isOpen }) => $isOpen ? '300px' : '0'};
  opacity: ${({ $isOpen }) => $isOpen ? '1' : '0'};
  visibility: ${({ $isOpen }) => $isOpen ? 'visible' : 'hidden'};
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    width: ${({ $isOpen }) => $isOpen ? '250px' : '0'};
  }
`;

const SearchInput = styled.input`
  flex: 1;
  padding: ${({ theme }) => theme.spacing[2]} ${({ theme }) => theme.spacing[3]};
  border: none;
  outline: none;
  font-size: 0.875rem;
  font-family: 'Public Sans', sans-serif;
  background: transparent;
  
  &::placeholder {
    color: ${({ theme }) => theme.colors.gray[400]};
  }
`;

const MobileMenuButton = styled(Button)`
  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: none;
  }
`;

export default function Header({ 
  title, 
  status = 'Active', 
  onMenuClick,
  onSearch,
  searchQuery = ''
}: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchToggle = () => {
    if (isSearchOpen) {
      setIsSearchOpen(false);
      setLocalSearchQuery('');
      onSearch?.('');
    } else {
      setIsSearchOpen(true);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchQuery(value);
    onSearch?.(value);
  };

  const handleSearchClose = () => {
    setIsSearchOpen(false);
    setLocalSearchQuery('');
    onSearch?.('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleSearchClose();
    }
  };

  return (
    <HeaderContainer>
      <HeaderContent>
        <LeftSection>
          <MobileMenuButton variant="ghost" size="sm" onClick={onMenuClick}>
            <Menu size={16} />
          </MobileMenuButton>
          
          <TitleSection>
            <Title>{title}</Title>
            <ChevronDown size={16} color="#6b7280" />
            <Badge $variant="success">{status}</Badge>
          </TitleSection>
        </LeftSection>
        
        <RightSection>
          <SearchContainer $isOpen={isSearchOpen}>
            <SearchInput
              ref={searchInputRef}
              type="text"
              placeholder="Search transactions..."
              value={localSearchQuery}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
            />
            <Button variant="ghost" size="sm" onClick={handleSearchClose}>
              <X size={16} />
            </Button>
          </SearchContainer>
          
          <Button variant="ghost" size="sm" onClick={handleSearchToggle}>
            <Search size={16} />
          </Button>
          <Button variant="ghost" size="sm">
            <LayoutGrid size={16} />
          </Button>
          <Avatar>
            <AvatarImage 
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face&auto=format&q=80" 
              alt="User"
            />
            <AvatarFallback $bgColor="#6b7280">JD</AvatarFallback>
          </Avatar>
        </RightSection>
      </HeaderContent>
    </HeaderContainer>
  );
}
