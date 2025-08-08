import { User } from "@/types";
import { ISummaryCard, ITransaction } from "@/types/transaction";


export const mockTransactions: ITransaction[] = [
  { id: '1', date: '2023-10-01', remark: 'Salary', amount: '$3,000', currency: 'USD', type: 'Credit' },
  { id: '2', date: '2023-10-02', remark: 'Groceries', amount: '-$150', currency: 'USD', type: 'Debit' },
  { id: '3', date: '2023-10-03', remark: 'Gym Membership', amount: '-$50', currency: 'USD', type: 'Debit' },
  { id: '4', date: '2023-10-04', remark: 'Dinner', amount: '-$40', currency: 'USD', type: 'Debit' },
  { id: '5', date: '2023-10-05', remark: 'Movie Tickets', amount: '-$30', currency: 'USD', type: 'Debit' },
  { id: '6', date: '2023-10-06', remark: 'Rent', amount: '-$1,200', currency: 'USD', type: 'Debit' },
  { id: '7', date: '2023-10-07', remark: 'Utilities', amount: '-$100', currency: 'USD', type: 'Debit' },
  { id: '8', date: '2023-10-08', remark: 'Car Payment', amount: '-$400', currency: 'USD', type: 'Debit' },
];

export const summaryData: ISummaryCard[] = [
  { title: 'Total Balance', value: '$12,345', change: '+5%', trend: 'up' },
  { title: 'Total Credits', value: '$7,890', change: '+3%', trend: 'up' },
  { title: 'Total Debits', value: '$4,455', change: '-2%', trend: 'down' },
  { title: 'Transactions', value: '150', change: '+10%', trend: 'up' },
];

export const mockUsers: User[] = [
  { 
    name: 'Ava', 
    initials: 'A', 
    color: '#3b82f6',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face&auto=format&q=80'
  },
  { 
    name: 'Liam', 
    initials: 'L', 
    color: '#22c55e',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face&auto=format&q=80'
  },
  { 
    name: 'Noah', 
    initials: 'N', 
    color: '#a855f7',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face&auto=format&q=80'
  },
  { 
    name: 'Emma', 
    initials: 'E', 
    color: '#ef4444',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face&auto=format&q=80'
  },
];
