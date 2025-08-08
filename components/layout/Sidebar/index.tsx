import { X } from "lucide-react";
import Image from "next/image";
import {
  Overlay,
  SidebarContainer,
  SidebarContent,
  HeaderRow,
  Logo,
  CloseButton,
  Nav,
  NavItem,
} from "./style";

interface SidebarProps {
  activeItem?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({
  activeItem = "Dashboard",
  isOpen = true,
  onClose,
}: SidebarProps) {
  const menuItems = [
    { name: "Dashboard", active: activeItem === "Dashboard" },
    { name: "Transactions", active: activeItem === "Transactions" },
    { name: "Reports", active: activeItem === "Reports" },
    { name: "Settings", active: activeItem === "Settings" },
  ];

  return (
    <>
      <Overlay isOpen={isOpen} onClick={onClose} />

      <SidebarContainer isOpen={isOpen}>
        <SidebarContent>
          <HeaderRow>
            <Logo>
              <Image
                src={"/logo.svg"}
                alt="finctrack-logo"
                width={100}
                height={30}
              />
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
