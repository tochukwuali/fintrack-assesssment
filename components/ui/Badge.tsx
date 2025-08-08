import styled, { css } from 'styled-components';

interface BadgeProps {
  $variant?: 'primary' | 'secondary' | 'success' | 'danger';
}

const badgeVariants = {
  primary: css`
    background-color: ${({ theme }) => theme.colors.primary[100]};
    color: ${({ theme }) => theme.colors.primary[700]};
  `,
  secondary: css`
    background-color: ${({ theme }) => theme.colors.gray[100]};
    color: ${({ theme }) => theme.colors.gray[700]};
  `,
  success: css`
    background-color: #dcfce7;
    color: #15803d;
  `,
  danger: css`
    background-color: ${({ theme }) => theme.colors.red[100]};
    color: ${({ theme }) => theme.colors.red[600]};
  `,
};

export const Badge = styled.span.withConfig({
  shouldForwardProp: (prop) => prop !== '$variant',
})<BadgeProps>`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme }) => theme.spacing[1]} ${({ theme }) => theme.spacing[2]};
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  white-space: nowrap;
  font-family: 'Public Sans', sans-serif;
  
  ${({ $variant = 'secondary' }) => badgeVariants[$variant]}
`;
