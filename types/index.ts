import { ITransaction } from "./transaction";

export interface FilterState {
  dateRange: string;
  transactionType: string;
  minAmount: string;
  maxAmount: string;
}

export interface LoadingState {
  transactions: boolean;
  summary: boolean;
}

export interface ErrorState {
  transactions: string | null;
  summary: string | null;
}

export interface User {
  name: string;
  initials: string;
  color: string;
  image?: string;
}

export interface SortConfig {
  field: keyof ITransaction;
  direction: 'asc' | 'desc';
}
