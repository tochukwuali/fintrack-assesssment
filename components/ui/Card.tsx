import styled from 'styled-components';

export const Card = styled.div`
  background-color: rgba(52, 97, 111, 0.09);
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  color: ${({ theme }) => theme.colors.gray[900]};
`;

export const CardHeader = styled.div`
  padding: ${({ theme }) => theme.spacing[6]};
  padding-bottom: ${({ theme }) => theme.spacing[2]};
`;

export const CardContent = styled.div`
  padding: ${({ theme }) => theme.spacing[6]};
`;

export const CardTitle = styled.h3`
  font-size: 0.875rem;
  font-weight: bold;
  color: black;
  margin: 0;
  font-family: 'Public Sans', sans-serif;
`;
