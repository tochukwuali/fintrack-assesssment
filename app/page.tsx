'use client'

import { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import styled from 'styled-components';

// Components
import FilterPanel from '@/components/dashboard/FilterPanel';
import NavigationTabs from '@/components/dashboard/NavigationTabs';
import SummaryCard from '@/components/dashboard/SummaryCard';
import UserInfo from '@/components/dashboard/UserInfo';
import Header from '@/components/layout/Header';
import { SummaryCardSkeleton } from '@/components/ui/LoadingSkeleton';
import TransactionTable from '@/components/dashboard/TransactionTable';

// Styles and hooks
import { theme } from '../styles/theme';
import { GlobalStyles } from '../styles/GlobalStyles';
import { useTransactionData, useTransactionFilters } from '../hooks/useTransactionData';
import { DashboardContainer, MainContent, ContentArea, SectionTitle, SummaryGrid } from './style';
import Sidebar from '@/components/layout/Sidebar';


export default function FinTrackDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const { transactions, summary, loadingState, errorState, retry } = useTransactionData();
  const {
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
  } = useTransactionFilters(transactions);

  const handleShare = () => {
    // if (navigator.share) {
    //   navigator.share({
    //     title: 'FinTrack Dashboard',
    //     url: window.location.href,
    //   });
    // } else {
    //   navigator.clipboard.writeText(window.location.href);
    //   alert('Link copied!');
    // }
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <DashboardContainer>
        <Sidebar 
          activeItem="Dashboard"
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
        />

        <MainContent>
          <Header 
            title="Wallet Ledger"
            status="Active"
            onMenuClick={() => setSidebarOpen(true)}
            onSearch={setSearchQuery}
            searchQuery={searchQuery}
          />

          <ContentArea>
            <UserInfo onShareClick={handleShare} />

            <NavigationTabs 
              activeTab={activeTab}
              tabs={['Overview', 'Transactions']}
              onTabChange={setActiveTab}
            />

            <FilterPanel 
              filters={filters}
              onFiltersChange={setFilters}
              onClearFilters={clearFilters}
            />

            <div style={{ marginBottom: '2rem' }}>
              <SectionTitle>Summary</SectionTitle>
              <SummaryGrid>
                {loadingState.summary ? (
                  Array(4).fill(0).map((_, index) => (
                    <SummaryCardSkeleton key={index} />
                  ))
                ) : (
                  summary.map((item, index) => (
                    <SummaryCard
                      key={index}
                      title={item.title}
                      value={item.value}
                      change={item.change}
                      trend={item.trend}
                    />
                  ))
                )}
              </SummaryGrid>
            </div>

            <TransactionTable
              transactions={filteredAndSortedTransactions}
              totalTransactions={transactions.length}
              hasActiveFilters={hasActiveFilters}
              hasActiveSearch={hasActiveSearch}
              loading={loadingState.transactions}
              error={errorState.transactions}
              onClearFilters={clearFilters}
              onClearSearch={clearSearch}
              onRetry={retry}
              sortConfig={sortConfig}
              onSort={handleSort}
            />
          </ContentArea>
        </MainContent>
      </DashboardContainer>
    </ThemeProvider>
  );
}
