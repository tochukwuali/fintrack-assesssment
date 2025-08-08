import { MoreHorizontal } from "lucide-react";
import { mockUsers } from "@/data/mockData";
import {
  UserInfoContainer,
  UsersSection,
  AvatarGroup,
  StyledAvatar,
  UserText,
  ActionsSection,
  CircularButton,
} from "./style";
import { AvatarImage, AvatarFallback } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";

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

export default function UserInfo({
  users = mockUsers,
  additionalCount = 12,
  onShareClick,
}: UserInfoProps) {
  return (
    <UserInfoContainer>
      <UsersSection>
        <AvatarGroup>
          {users.slice(0, 4).map((user, index) => (
            <StyledAvatar key={index} $index={index}>
              <AvatarImage
                src={user.image || "/placeholder-user.jpg"}
                alt={user.name}
              />
              <AvatarFallback $bgColor={user.color}>
                {user.initials}
              </AvatarFallback>
            </StyledAvatar>
          ))}
        </AvatarGroup>
        <UserText>
          <span className="desktop-text">
            {users.map((u) => u.name).join(", ")} +{additionalCount} others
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
