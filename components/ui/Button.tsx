import styled, { css } from 'styled-components';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  $fullWidth?: boolean;
  disabled?: boolean;
}

const buttonVariants = {
  primary: css`
    background-color: #4B8B9F;
    color: black;
    border: 1px solid #4B8B9F;
    border-radius: 16px;
    
    &:hover:not(:disabled) {
      background-color: #3A6C7B;
      border-color: #3A6C7B;
    }
  `,
  secondary: css`
    background-color: ${({ theme }) => theme.colors.gray[100]};
    color: ${({ theme }) => theme.colors.gray[900]};
    border: 1px solid ${({ theme }) => theme.colors.gray[200]};
    
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.gray[200]};
    }
  `,
  outline: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.gray[700]};
    border: 1px solid ${({ theme }) => theme.colors.gray[300]};
    
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.gray[50]};
    }
  `,
  ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.gray[700]};
    border: 1px solid transparent;
    
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.colors.gray[100]};
    }
  `,
};

const buttonSizes = {
  sm: css`
    padding: ${({ theme }) => theme.spacing[2]} ${({ theme }) => theme.spacing[3]};
    font-size: 0.875rem;
    height: 2rem;
  `,
  md: css`
    padding: ${({ theme }) => theme.spacing[2]} ${({ theme }) => theme.spacing[4]};
    font-size: 0.875rem;
    height: 2.5rem;
  `,
  lg: css`
    padding: ${({ theme }) => theme.spacing[3]} ${({ theme }) => theme.spacing[6]};
    font-size: 1rem;
    height: 3rem;
  `,
};

export const Button = styled.button.withConfig({
  shouldForwardProp: (prop) => !['variant', 'size', '$fullWidth'].includes(prop),
})<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[2]};
  font-weight: 500;
  transition: all ${({ theme }) => theme.transitions.fast};
  cursor: pointer;
  white-space: nowrap;
  font-family: 'Public Sans', sans-serif;
  
  ${({ variant = 'primary' }) => buttonVariants[variant]}
  ${({ size = 'md' }) => buttonSizes[size]}
  
  ${({ $fullWidth }) => $fullWidth && css`
    width: 100%;
  `}
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary[500]};
    outline-offset: 2px;
  }
`;
