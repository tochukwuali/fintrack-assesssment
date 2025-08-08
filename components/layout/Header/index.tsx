import { useState, useRef, useEffect } from "react";
import {
  HeaderContainer,
  HeaderContent,
  LeftSection,
  MobileMenuButton,
  TitleSection,
  Title,
  RightSection,
  SearchContainer,
  SearchInput,
} from "./style";
import { Menu, Search, LayoutGrid, ChevronDown, X } from "lucide-react";
import { TypeBadge, TypeDot } from "@/components/dashboard/TransactionTable/style";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";

interface HeaderProps {
  title: string;
  status?: string;
  onMenuClick?: () => void;
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export default function Header({
  title,
  status = "Active",
  onMenuClick,
  onSearch,
  searchQuery = "",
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
      setLocalSearchQuery("");
      onSearch?.("");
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
    setLocalSearchQuery("");
    onSearch?.("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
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
            <TypeBadge>
              <TypeDot $type={'Credit'} />
              <span>{status}</span>
            </TypeBadge>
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
