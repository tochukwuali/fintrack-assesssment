import styled from 'styled-components';

export const Avatar = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.gray[100]};
  position: relative;
`;

export const AvatarImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  
  &:not([src]), &[src=""] {
    display: none;
  }
  
  &[src]:not([src=""]) {
    display: block;
  }
`;

export const AvatarFallback = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$bgColor',
})<{ $bgColor?: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 0.75rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ $bgColor, theme }) => $bgColor || theme.colors.gray[500]};
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
`;
