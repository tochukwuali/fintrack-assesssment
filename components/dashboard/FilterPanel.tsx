import styled from 'styled-components';
import { useState } from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Filter, X } from 'lucide-react';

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

const FilterContainer = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing[6]};
`;

const FilterHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing[4]};
`;

const FilterContent = styled.div<{ $isOpen: boolean }>`
  display: ${({ $isOpen }) => $isOpen ? 'block' : 'none'};
`;

const FilterGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing[4]};
  
  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[2]};
`;

const FilterLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.gray[700]};
  font-family: 'Public Sans', sans-serif;
`;

const FilterSelect = styled.select`
  width: 100%;
  padding: ${({ theme }) => theme.spacing[2]} ${({ theme }) => theme.spacing[3]};
  border: 1px solid ${({ theme }) => theme.colors.gray[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 0.875rem;
  background-color: white;
  font-family: 'Public Sans', sans-serif;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' strokeLinecap='round' strokeLinejoin='round' strokeWidth='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
  background-position: right 0.5rem center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;
  padding-right: 2.5rem;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

const FilterInput = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing[2]} ${({ theme }) => theme.spacing[3]};
  border: 1px solid ${({ theme }) => theme.colors.gray[300]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-size: 0.875rem;
  font-family: 'Public Sans', sans-serif;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
`;

export default function FilterPanel({ filters, onFiltersChange, onClearFilters }: FilterPanelProps) {
  const [showFilters, setShowFilters] = useState(false);
  
  const hasActiveFilters = filters.dateRange !== 'all' || 
                          filters.transactionType !== 'all' || 
                          filters.minAmount !== '' || 
                          filters.maxAmount !== '';

  const activeFilterCount = Object.values(filters).filter(v => v && v !== 'all').length;

  return (
    <FilterContainer>
      <FilterHeader>
        <Button 
          variant="outline" 
          onClick={() => setShowFilters(!showFilters)}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Filter size={16} />
          Filters
          {hasActiveFilters && (
            <Badge $variant="primary" style={{ marginLeft: '0.25rem' }}>
              {activeFilterCount}
            </Badge>
          )}
        </Button>
        
        {hasActiveFilters && (
          <Button variant="ghost" onClick={onClearFilters} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <X size={16} />
            Clear all
          </Button>
        )}
      </FilterHeader>
      
      <FilterContent $isOpen={showFilters}>
        <Card style={{ padding: '1rem' }}>
          <FilterGrid>
            <FilterGroup>
              <FilterLabel>Date Range</FilterLabel>
              <FilterSelect 
                value={filters.dateRange}
                onChange={(e) => onFiltersChange({...filters, dateRange: e.target.value})}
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
                onChange={(e) => onFiltersChange({...filters, transactionType: e.target.value})}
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
                onChange={(e) => onFiltersChange({...filters, minAmount: e.target.value})}
              />
            </FilterGroup>
            
            <FilterGroup>
              <FilterLabel>Max Amount</FilterLabel>
              <FilterInput
                type="number"
                placeholder="$10,000"
                value={filters.maxAmount}
                onChange={(e) => onFiltersChange({...filters, maxAmount: e.target.value})}
              />
            </FilterGroup>
          </FilterGrid>
        </Card>
      </FilterContent>
    </FilterContainer>
  );
}
