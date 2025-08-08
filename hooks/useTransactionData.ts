import { useState, useEffect, useMemo } from 'react';
import { FilterState, LoadingState, ErrorState, SortConfig } from '../types';
import { mockTransactions, summaryData } from '../data/mockData';
import { ISummaryCard, ITransaction } from '@/types/transaction';

export function useTransactionData() {
  const [transactions, setTransactions] = useState<ITransaction[]>([]);
  const [summary, setSummary] = useState<ISummaryCard[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>({
    transactions: true,
    summary: true
  });
  const [errorState, setErrorState] = useState<ErrorState>({
    transactions: null,
    summary: null
  });

  // Load data with simulated delay
  useEffect(() => {
    const loadData = async () => {
      setLoadingState({ transactions: true, summary: true });
      setErrorState({ transactions: null, summary: null });
      
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Set data
        setTransactions(mockTransactions);
        setSummary(summaryData);
        setLoadingState({ transactions: false, summary: false });
      } catch (error) {
        setErrorState({
          transactions: 'Failed to load transactions',
          summary: 'Failed to load summary data'
        });
        setLoadingState({ transactions: false, summary: false });
      }
    };
    
    loadData();
  }, []);

  const retry = () => {
    const loadData = async () => {
      setLoadingState({ transactions: true, summary: true });
      setErrorState({ transactions: null, summary: null });
      
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Set data
        setTransactions(mockTransactions);
        setSummary(summaryData);
        setLoadingState({ transactions: false, summary: false });
      } catch (error) {
        setErrorState({
          transactions: 'Failed to load transactions',
          summary: 'Failed to load summary data'
        });
        setLoadingState({ transactions: false, summary: false });
      }
    };
    
    loadData();
  };

  return {
    transactions,
    summary,
    loadingState,
    errorState,
    retry
  };
}

export function useTransactionFilters(transactions: ITransaction[]) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterState>({
    dateRange: 'all',
    transactionType: 'all',
    minAmount: '',
    maxAmount: ''
  });
  const [sortConfig, setSortConfig] = useState<SortConfig>({ 
    field: 'date', 
    direction: 'desc' 
  });

  const filteredAndSortedTransactions = useMemo(() => {
    if (!Array.isArray(transactions) || transactions.length === 0) {
      return [];
    }

    let filtered = transactions;

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = transactions.filter(transaction => 
        transaction.remark?.toLowerCase().includes(query) ||
        transaction.amount?.toLowerCase().includes(query) ||
        transaction.type?.toLowerCase().includes(query) ||
        transaction.currency?.toLowerCase().includes(query) ||
        transaction.date?.toLowerCase().includes(query)
      );
    }

    // Apply filters
    filtered = filtered.filter(transaction => {
      // Date range filter
      if (filters.dateRange !== 'all') {
        const transactionDate = new Date(transaction.date);
        const today = new Date();
        
        switch (filters.dateRange) {
          case 'today':
            if (transactionDate.toDateString() !== today.toDateString()) return false;
            break;
          case 'week':
            const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
            if (transactionDate < weekAgo) return false;
            break;
          case 'month':
            const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
            if (transactionDate < monthAgo) return false;
            break;
        }
      }
      
      // Transaction type filter
      if (filters.transactionType !== 'all' && 
          transaction.type.toLowerCase() !== filters.transactionType.toLowerCase()) {
        return false;
      }
      
      // Amount filters
      if (filters.minAmount) {
        const amount = Math.abs(parseFloat(transaction.amount.replace(/[$,]/g, '')));
        if (amount < parseFloat(filters.minAmount)) return false;
      }
      
      if (filters.maxAmount) {
        const amount = Math.abs(parseFloat(transaction.amount.replace(/[$,]/g, '')));
        if (amount > parseFloat(filters.maxAmount)) return false;
      }
      
      return true;
    });

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      let aValue: any = a[sortConfig.field];
      let bValue: any = b[sortConfig.field];
      
      // Special handling for amount
      if (sortConfig.field === 'amount') {
        aValue = parseFloat(a.amount.replace(/[$,]/g, ''));
        bValue = parseFloat(b.amount.replace(/[$,]/g, ''));
      }
      
      const modifier = sortConfig.direction === 'asc' ? 1 : -1;
      
      if (aValue < bValue) return -1 * modifier;
      if (aValue > bValue) return 1 * modifier;
      return 0;
    });

    return sorted;
  }, [transactions, searchQuery, filters, sortConfig]);

  const handleSort = (field: keyof ITransaction) => {
    if (sortConfig.field === field) {
      setSortConfig({
        field,
        direction: sortConfig.direction === 'asc' ? 'desc' : 'asc'
      });
    } else {
      setSortConfig({ field, direction: 'asc' });
    }
  };

  const clearFilters = () => {
    setFilters({
      dateRange: 'all',
      transactionType: 'all',
      minAmount: '',
      maxAmount: ''
    });
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const hasActiveFilters = filters.dateRange !== 'all' || 
                          filters.transactionType !== 'all' || 
                          filters.minAmount !== '' || 
                          filters.maxAmount !== '';

  const hasActiveSearch = searchQuery.trim().length > 0;

  return {
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    sortConfig,
    handleSort,
    filteredAndSortedTransactions,
    clearFilters,
    clearSearch,
    hasActiveFilters,
    hasActiveSearch
  };
}
