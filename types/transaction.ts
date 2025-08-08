export interface ITransaction {
  id: string;
  date: string;
  remark: string;
  amount: string;
  currency: string;
  type: 'Credit' | 'Debit';
}

export interface IFilterState {
  dateRange: string;
  transactionType: string;
  minAmount: string;
  maxAmount: string;
}

export interface ISummaryCard {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
}

export interface ILoadingState {
  transactions: boolean;
  summary: boolean;
  filters: boolean;
}

export interface IErrorState {
  transactions: string | null;
  summary: string | null;
  general: string | null;
}
