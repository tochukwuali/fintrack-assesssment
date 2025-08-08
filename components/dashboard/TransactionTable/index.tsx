import { ChevronDown, ChevronUp } from "lucide-react";
import { SortConfig } from "@/types";
import { ITransaction } from "@/types/transaction";
import {
  TableCard,
  ResultsInfo,
  ResultsText,
  FilterBadge,
  TableHeader,
  TableHeaderCell,
  SortIcon,
  TableRow,
  TableCell,
  TypeBadge,
  TypeDot,
  TableContainer,
  Table,
} from "./style";
import { TransactionTableSkeleton } from "@/components/ui/LoadingSkeleton";
import { ErrorState, NoTransactionsState } from "@/components/ui/EmptyState";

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
  onSort,
}: TransactionTableProps) {
  const getSortIcon = (field: keyof ITransaction) => {
    if (sortConfig?.field !== field) {
      return <ChevronDown size={12} />;
    }
    return sortConfig.direction === "asc" ? (
      <ChevronUp size={12} />
    ) : (
      <ChevronDown size={12} />
    );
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
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "3rem 1.5rem",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "3rem",
                height: "3rem",
                backgroundColor: "#f3f4f6",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1rem",
              }}
            >
              <ChevronDown size={24} color="#9ca3af" />
            </div>
            <h3
              style={{
                fontSize: "1.125rem",
                fontWeight: "600",
                marginBottom: "0.5rem",
                fontFamily: "Public Sans, sans-serif",
              }}
            >
              No transactions yet
            </h3>
            <p
              style={{
                color: "#6b7280",
                maxWidth: "24rem",
                margin: 0,
                fontFamily: "Public Sans, sans-serif",
              }}
            >
              Your transaction history will appear here once you start making
              transactions.
            </p>
          </div>
        </TableCard>
      );
    }

    return (
      <NoTransactionsState
        onClearFilters={hasActiveSearch ? onClearSearch : onClearFilters}
      />
    );
  }

  return (
    <TableCard>
      <ResultsInfo>
        <ResultsText>
          Showing {transactions.length} of {totalTransactions} transactions
        </ResultsText>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          {hasActiveFilters && <FilterBadge>Filters applied</FilterBadge>}
          {hasActiveSearch && <FilterBadge>Search active</FilterBadge>}
        </div>
      </ResultsInfo>

      <TableContainer>
        <Table>
          <TableHeader>
            <tr>
              <TableHeaderCell
                onClick={() => handleHeaderClick("date")}
                style={{ width: "50%", minWidth: "120px" }}
              >
                Date
                <SortIcon>{getSortIcon("date")}</SortIcon>
              </TableHeaderCell>
              <TableHeaderCell
                onClick={() => handleHeaderClick("remark")}
                style={{ minWidth: "150px" }}
              >
                Remark
                <SortIcon>{getSortIcon("remark")}</SortIcon>
              </TableHeaderCell>
              <TableHeaderCell
                onClick={() => handleHeaderClick("amount")}
                style={{ minWidth: "100px" }}
              >
                Amount
                <SortIcon>{getSortIcon("amount")}</SortIcon>
              </TableHeaderCell>
              <TableHeaderCell
                onClick={() => handleHeaderClick("type")}
                style={{ minWidth: "120px" }}
              >
                Type
                <SortIcon>{getSortIcon("type")}</SortIcon>
              </TableHeaderCell>
            </tr>
          </TableHeader>
          <tbody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell style={{ minWidth: "120px" }}>
                  {transaction.date}
                </TableCell>
                <TableCell style={{ minWidth: "150px" }}>
                  {transaction.remark}
                </TableCell>
                <TableCell style={{ fontWeight: "500", minWidth: "100px" }}>
                  {transaction.amount}
                </TableCell>
                <TableCell style={{ minWidth: "120px" }}>
                  <TypeBadge>
                    <TypeDot $type={transaction.type} />
                    <span>{transaction.type}</span>
                  </TypeBadge>
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </TableContainer>
    </TableCard>
  );
}
