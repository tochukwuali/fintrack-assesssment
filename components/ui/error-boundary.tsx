'use client'

import React from 'react';
import styled from 'styled-components';
import { Button } from './Button';
import { Card, CardContent } from './Card';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
  text-align: center;
`;

const ErrorIcon = styled.div`
  width: 3rem;
  height: 3rem;
  background-color: ${({ theme }) => theme.colors.red[100]};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
`;

const ErrorTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray[900]};
  margin: 0 0 0.5rem 0;
`;

const ErrorDescription = styled.p`
  color: ${({ theme }) => theme.colors.gray[500]};
  margin: 0 0 1.5rem 0;
  max-width: 24rem;
`;

const ErrorCard = styled(Card)`
  margin: 1rem;
`;

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <ErrorCard>
          <CardContent style={{ padding: 0 }}>
            <ErrorContainer>
              <ErrorIcon>
                <AlertTriangle size={24} color="#ef4444" />
              </ErrorIcon>
              <ErrorTitle>Something went wrong</ErrorTitle>
              <ErrorDescription>
                An unexpected error occurred. Please refresh the page to try again.
              </ErrorDescription>
              <Button 
                onClick={() => window.location.reload()} 
                variant="outline"
              >
                <RefreshCw size={16} style={{ marginRight: '0.5rem' }} />
                Refresh page
              </Button>
            </ErrorContainer>
          </CardContent>
        </ErrorCard>
      );
    }

    return this.props.children;
  }
}
