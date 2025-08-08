import styled from "styled-components";
import { useState } from "react";
import {  Filter, X } from "lucide-react";
import { FilterContainer, FilterHeader, FilterContent, FilterGrid, FilterGroup, FilterLabel, FilterSelect, FilterInput } from "./style";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface FilterState {
  dateRange: string;
  transactionType: string;
  minAmount: string;
  maxAmount: string;
}

interface FilterPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export default function FilterPanel({
  filters,
  onFiltersChange,
  onClearFilters,
}: FilterPanelProps) {
  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters =
    filters.dateRange !== "all" ||
    filters.transactionType !== "all" ||
    filters.minAmount !== "" ||
    filters.maxAmount !== "";

  const activeFilterCount = Object.values(filters).filter(
    (v) => v && v !== "all"
  ).length;

  return (
    <FilterContainer>
      <FilterHeader>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
        >
          <Filter size={16} />
          Filters
          {hasActiveFilters && (
            <Badge $variant="primary" style={{ marginLeft: "0.25rem" }}>
              {activeFilterCount}
            </Badge>
          )}
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            onClick={onClearFilters}
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <X size={16} />
            Clear all
          </Button>
        )}
      </FilterHeader>

      <FilterContent $isOpen={showFilters}>
        <Card style={{ padding: "1rem" }}>
          <FilterGrid>
            <FilterGroup>
              <FilterLabel>Date Range</FilterLabel>
              <FilterSelect
                value={filters.dateRange}
                onChange={(e) =>
                  onFiltersChange({ ...filters, dateRange: e.target.value })
                }
              >
                <option value="all">All Time</option>
                <option value="today">Today</option>
                <option value="week">Last 7 Days</option>
                <option value="month">Last 30 Days</option>
              </FilterSelect>
            </FilterGroup>

            <FilterGroup>
              <FilterLabel>Transaction Type</FilterLabel>
              <FilterSelect
                value={filters.transactionType}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    transactionType: e.target.value,
                  })
                }
              >
                <option value="all">All Types</option>
                <option value="credit">Credit Only</option>
                <option value="debit">Debit Only</option>
              </FilterSelect>
            </FilterGroup>

            <FilterGroup>
              <FilterLabel>Min Amount</FilterLabel>
              <FilterInput
                type="number"
                placeholder="$0"
                value={filters.minAmount}
                onChange={(e) =>
                  onFiltersChange({ ...filters, minAmount: e.target.value })
                }
              />
            </FilterGroup>

            <FilterGroup>
              <FilterLabel>Max Amount</FilterLabel>
              <FilterInput
                type="number"
                placeholder="$10,000"
                value={filters.maxAmount}
                onChange={(e) =>
                  onFiltersChange({ ...filters, maxAmount: e.target.value })
                }
              />
            </FilterGroup>
          </FilterGrid>
        </Card>
      </FilterContent>
    </FilterContainer>
  );
}
