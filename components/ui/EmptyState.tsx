import styled from 'styled-components';
import { Button } from './Button';
import { Card, CardContent } from './Card';
import { FileX, Filter, RefreshCw, AlertCircle } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  icon?: React.ReactNode;
}

const EmptyStateContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
  text-align: center;
`;

const EmptyStateIcon = styled.div`
  width: 3rem;
  height: 3rem;
  background-color: ${({ theme }) => theme.colors.gray[100]};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
`;

const EmptyStateTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray[900]};
  margin: 0 0 0.5rem 0;
  font-family: 'Public Sans', sans-serif;
`;

const EmptyStateDescription = styled.p`
  color: ${({ theme }) => theme.colors.gray[500]};
  margin: 0 0 1.5rem 0;
  max-width: 24rem;
  font-family: 'Public Sans', sans-serif;
`;

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <Card style={{ backgroundColor: 'white' }}>
      <CardContent style={{ padding: 0 }}>
        <EmptyStateContainer>
          <EmptyStateIcon>
            {icon || <FileX size={24} color="#9ca3af" />}
          </EmptyStateIcon>
          <EmptyStateTitle>{title}</EmptyStateTitle>
          <EmptyStateDescription>{description}</EmptyStateDescription>
          {action && (
            <Button variant="outline" onClick={action.onClick}>
              {action.label}
            </Button>
          )}
        </EmptyStateContainer>
      </CardContent>
    </Card>
  );
}

export function NoTransactionsState({ onClearFilters }: { onClearFilters?: () => void }) {
  return (
    <EmptyState
      title="No transactions found"
      description="There are no transactions matching your current filters. Try adjusting your search criteria."
      action={onClearFilters ? {
        label: "Clear filters",
        onClick: onClearFilters
      } : undefined}
      icon={<Filter size={24} color="#9ca3af" />}
    />
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <EmptyState
      title="Something went wrong"
      description={message || "An unexpected error occurred. Please try again."}
      action={onRetry ? {
        label: "Try again",
        onClick: onRetry
      } : undefined}
      icon={<AlertCircle size={24} color="#f87171" />}
    />
  );
}
