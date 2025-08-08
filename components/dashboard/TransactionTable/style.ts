import { Card } from "@/components/ui/Card";
import styled from "styled-components";

export const TableContainer = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  
  /* Custom scrollbar for better mobile experience */
  &::-webkit-scrollbar {
    height: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }
`;

export const TableCard = styled(Card)`
  padding: 0;
  background-color: white;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const TableHeader = styled.thead`
  background-color: ${({ theme }) => theme.colors.gray[50]};
`;

export const TableHeaderCell = styled.th`
  text-align: left;
  padding: ${({ theme }) => theme.spacing[4]};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.gray[600]};
  font-size: 0.875rem;
  cursor: pointer;
  font-family: 'Public Sans', sans-serif;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
`;

export const SortIcon = styled.span`
  display: inline-flex;
  align-items: center;
  margin-left: 4px;
`;

export const TableRow = styled.tr`
  border-top: 1px solid ${({ theme }) => theme.colors.gray[100]};
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.gray[50]};
  }
`;

export const TableCell = styled.td`
  padding: ${({ theme }) => theme.spacing[4]};
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gray[900]};
  font-family: 'Public Sans', sans-serif;
`;

export const TypeBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  background-color: rgba(52, 97, 111, 0.09);
  padding: ${({ theme }) => theme.spacing[1]} ${({ theme }) => theme.spacing[2]};
  border-radius: 16px;
  font-size: 0.75rem;
  font-family: 'Public Sans', sans-serif;
`;

export const TypeDot = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$type',
})<{ $type: 'Credit' | 'Debit' }>`
  width: 6px;
  height: 6px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background-color: ${({ $type }) => 
    $type === 'Credit' ? '#22c55e' : '#ef4444'};
`;

export const ResultsInfo = styled.div`
  padding: ${({ theme }) => theme.spacing[4]};
  background-color: ${({ theme }) => theme.colors.gray[50]};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray[200]};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ResultsText = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gray[600]};
  font-family: 'Public Sans', sans-serif;
`;

export const FilterBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme }) => theme.spacing[1]} ${({ theme }) => theme.spacing[2]};
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background-color: #dbeafe;
  color: #2563eb;
  font-family: 'Public Sans', sans-serif;
`;