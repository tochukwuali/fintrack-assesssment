import { useState, useMemo } from "react";
import { ITransaction, IFilterState } from "../types/transaction";

export function useTransactionFilters(transactions: ITransaction[]) {
  const [filters, setFilters] = useState<IFilterState>({
    dateRange: "all",
    transactionType: "all",
    minAmount: "",
    maxAmount: "",
  });

  const filteredTransactions = useMemo(() => {
    if (!Array.isArray(transactions) || transactions.length === 0) {
      return [];
    }

    return transactions.filter((transaction) => {
      try {
        if (filters.dateRange !== "all") {
          const transactionDate = new Date(transaction.date);
          if (isNaN(transactionDate.getTime())) return false; // Invalid date

          const today = new Date();

          switch (filters.dateRange) {
            case "today":
              if (transactionDate.toDateString() !== today.toDateString())
                return false;
              break;
            case "week":
              const weekAgo = new Date(
                today.getTime() - 7 * 24 * 60 * 60 * 1000
              );
              if (transactionDate < weekAgo) return false;
              break;
            case "month":
              const monthAgo = new Date(
                today.getTime() - 30 * 24 * 60 * 60 * 1000
              );
              if (transactionDate < monthAgo) return false;
              break;
            case "year":
              const yearAgo = new Date(
                today.getTime() - 365 * 24 * 60 * 60 * 1000
              );
              if (transactionDate < yearAgo) return false;
              break;
          }
        }

        // Transaction type filter
        if (
          filters.transactionType !== "all" &&
          transaction.type.toLowerCase() !== filters.transactionType
        ) {
          return false;
        }

        // Amount filter with error handling
        try {
          const amount = Math.abs(
            parseFloat(transaction.amount.replace(/[$,\s]/g, ""))
          );
          if (isNaN(amount)) return false; // Invalid amount

          if (filters.minAmount) {
            const minAmount = parseFloat(filters.minAmount);
            if (!isNaN(minAmount) && amount < minAmount) return false;
          }

          if (filters.maxAmount) {
            const maxAmount = parseFloat(filters.maxAmount);
            if (!isNaN(maxAmount) && amount > maxAmount) return false;
          }
        } catch (error) {
          console.error("Amount filtering error:", error);
          return false;
        }

        return true;
      } catch (error) {
        console.error("Transaction filtering error:", error);
        return false;
      }
    });
  }, [transactions, filters]);

  const clearFilters = () => {
    setFilters({
      dateRange: "all",
      transactionType: "all",
      minAmount: "",
      maxAmount: "",
    });
  };

  const hasActiveFilters =
    filters.dateRange !== "all" ||
    filters.transactionType !== "all" ||
    filters.minAmount ||
    filters.maxAmount;

  return {
    filters,
    setFilters,
    filteredTransactions,
    clearFilters,
    hasActiveFilters,
  };
}
