import styled from 'styled-components';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '../ui/Card';
import { TransactionTableSkeleton } from '../ui/LoadingSkeleton';
import { NoTransactionsState, ErrorState } from '../ui/EmptyState';
import { SortConfig } from '@/types';
import { ITransaction } from '@/types/transaction';

interface TransactionTableProps {
  transactions: ITransaction[];
  totalTransactions: number;
  hasActiveFilters: boolean | string;
  hasActiveSearch?: boolean;
  loading?: boolean;
  error?: string | null;
  onClearFilters?: () => void;
  onClearSearch?: () => void;
  onRetry?: () => void;
  sortConfig?: SortConfig;
  onSort?: (field: keyof ITransaction) => void;
}

const TableCard = styled(Card)`
  padding: 0;
  background-color: white;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const TableHeader = styled.thead`
  background-color: ${({ theme }) => theme.colors.gray[50]};
`;

const TableHeaderCell = styled.th`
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

const SortIcon = styled.span`
  display: inline-flex;
  align-items: center;
  margin-left: 4px;
`;

const TableRow = styled.tr`
  border-top: 1px solid ${({ theme }) => theme.colors.gray[100]};
  
  &:hover {
    background-color: ${({ theme }) => theme.colors.gray[50]};
  }
`;

const TableCell = styled.td`
  padding: ${({ theme }) => theme.spacing[4]};
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gray[900]};
  font-family: 'Public Sans', sans-serif;
`;

const TypeBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  background-color: rgba(52, 97, 111, 0.09);
  padding: ${({ theme }) => theme.spacing[1]} ${({ theme }) => theme.spacing[2]};
  border-radius: 16px;
  font-size: 0.75rem;
  font-family: 'Public Sans', sans-serif;
`;

const TypeDot = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$type',
})<{ $type: 'Credit' | 'Debit' }>`
  width: 6px;
  height: 6px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background-color: ${({ $type }) => 
    $type === 'Credit' ? '#22c55e' : '#ef4444'};
`;

const ResultsInfo = styled.div`
  padding: ${({ theme }) => theme.spacing[4]};
  background-color: ${({ theme }) => theme.colors.gray[50]};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray[200]};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ResultsText = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gray[600]};
  font-family: 'Public Sans', sans-serif;
`;

const FilterBadge = styled.span`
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

export default function TransactionTable({ 
  transactions, 
  totalTransactions, 
  hasActiveFilters,
  hasActiveSearch = false,
  loading = false,
  error = null,
  onClearFilters,
  onClearSearch,
  onRetry,
  sortConfig,
  onSort
}: TransactionTableProps) {
  const getSortIcon = (field: keyof ITransaction) => {
    if (sortConfig?.field !== field) {
      return <ChevronDown size={12} />;
    }
    return sortConfig.direction === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
  };

  const handleHeaderClick = (field: keyof ITransaction) => {
    if (onSort) {
      onSort(field);
    }
  };

  if (loading) {
    return (
      <TableCard>
        <TransactionTableSkeleton />
      </TableCard>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (transactions.length === 0) {
    if (totalTransactions === 0) {
      return (
        <TableCard>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '3rem 1.5rem', 
            textAlign: 'center' 
          }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              backgroundColor: '#f3f4f6',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem'
            }}>
              <ChevronDown size={24} color="#9ca3af" />
            </div>
            <h3 style={{ 
              fontSize: '1.125rem', 
              fontWeight: '600', 
              marginBottom: '0.5rem',
              fontFamily: 'Public Sans, sans-serif'
            }}>
              No transactions yet
            </h3>
            <p style={{ 
              color: '#6b7280', 
              maxWidth: '24rem', 
              margin: 0,
              fontFamily: 'Public Sans, sans-serif'
            }}>
              Your transaction history will appear here once you start making transactions.
            </p>
          </div>
        </TableCard>
      );
    }
    
    return <NoTransactionsState onClearFilters={hasActiveSearch ? onClearSearch : onClearFilters} />;
  }

  return (
    <TableCard>
      <ResultsInfo>
        <ResultsText>
          Showing {transactions.length} of {totalTransactions} transactions
        </ResultsText>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {hasActiveFilters && <FilterBadge>Filters applied</FilterBadge>}
          {hasActiveSearch && <FilterBadge>Search active</FilterBadge>}
        </div>
      </ResultsInfo>

      <Table>
        <TableHeader>
          <tr>
            <TableHeaderCell 
              onClick={() => handleHeaderClick('date')} 
              style={{ width: '50%' }}
            >
              Date
              <SortIcon>
                {getSortIcon('date')}
              </SortIcon>
            </TableHeaderCell>
            <TableHeaderCell onClick={() => handleHeaderClick('remark')}>
              Remark
              <SortIcon>
                {getSortIcon('remark')}
              </SortIcon>
            </TableHeaderCell>
            <TableHeaderCell onClick={() => handleHeaderClick('amount')}>
              Amount
              <SortIcon>
                {getSortIcon('amount')}
              </SortIcon>
            </TableHeaderCell>
            <TableHeaderCell onClick={() => handleHeaderClick('type')}>
              Type
              <SortIcon>
                {getSortIcon('type')}
              </SortIcon>
            </TableHeaderCell>
          </tr>
        </TableHeader>
        <tbody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell>{transaction.date}</TableCell>
              <TableCell>{transaction.remark}</TableCell>
              <TableCell style={{ fontWeight: '500' }}>{transaction.amount}</TableCell>
              <TableCell>
                <TypeBadge>
                  <TypeDot $type={transaction.type} />
                  <span>{transaction.type}</span>
                </TypeBadge>
              </TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </TableCard>
  );
}
