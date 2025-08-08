import { useState, useMemo } from 'react';
import { ITransaction } from '../types/transaction';

export type SortField = 'date' | 'remark' | 'amount' | 'type';
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

export function useTransactionSearch(transactions: ITransaction[]) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ field: 'date', direction: 'desc' });

  const searchedAndSortedTransactions = useMemo(() => {
    if (!Array.isArray(transactions) || transactions.length === 0) {
      return [];
    }

    let filtered = transactions;

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = transactions.filter(transaction => {
        return (
          transaction.remark?.toLowerCase().includes(query) ||
          transaction.amount?.toLowerCase().includes(query) ||
          transaction.type?.toLowerCase().includes(query) ||
          transaction.currency?.toLowerCase().includes(query) ||
          transaction.date?.toLowerCase().includes(query)
        );
      });
    }

    const sorted = [...filtered].sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortConfig.field) {
        case 'date':
          aValue = new Date(a.date || '').getTime();
          bValue = new Date(b.date || '').getTime();
          break;
        case 'amount':
          aValue = Math.abs(parseFloat((a.amount || '0').replace(/[$,]/g, '')));
          bValue = Math.abs(parseFloat((b.amount || '0').replace(/[$,]/g, '')));
          break;
        case 'remark':
          aValue = (a.remark || '').toLowerCase();
          bValue = (b.remark || '').toLowerCase();
          break;
        case 'type':
          aValue = (a.type || '').toLowerCase();
          bValue = (b.type || '').toLowerCase();
          break;
        default:
          return 0;
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return sorted;
  }, [transactions, searchQuery, sortConfig]);

  const handleSort = (field: SortField) => {
    setSortConfig(prevConfig => ({
      field,
      direction: prevConfig.field === field && prevConfig.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  return {
    searchQuery,
    setSearchQuery,
    sortConfig,
    handleSort,
    searchedAndSortedTransactions,
    clearSearch,
    hasActiveSearch: searchQuery.trim().length > 0
  };
}
