import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

export const SkeletonBase = styled.div`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite;
  border-radius: 4px;
`;

const SkeletonContainer = styled.div`
  padding: 0;
`;

const SkeletonHeader = styled.div`
  background-color: #f9fafb;
  padding: 1rem;
`;

const SkeletonHeaderBar = styled(SkeletonBase)`
  height: 1rem;
  width: 12rem;
`;

const SkeletonRow = styled.div`
  border-top: 1px solid #f3f4f6;
  padding: 1rem;
`;

const SkeletonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
`;

const SkeletonCell = styled(SkeletonBase)`
  height: 1rem;
`;

export function TransactionTableSkeleton() {
  return (
    <SkeletonContainer>
      <SkeletonHeader>
        <SkeletonHeaderBar />
      </SkeletonHeader>
      {[...Array(5)].map((_, i) => (
        <SkeletonRow key={i}>
          <SkeletonGrid>
            <SkeletonCell />
            <SkeletonCell />
            <SkeletonCell />
            <SkeletonCell style={{ width: '4rem' }} />
          </SkeletonGrid>
        </SkeletonRow>
      ))}
    </SkeletonContainer>
  );
}

const SummarySkeletonContainer = styled.div`
  background-color: rgba(52, 97, 111, 0.09);
  padding: 1.5rem;
  border-radius: 0.5rem;
`;

const SummarySkeletonHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const SummarySkeletonTitle = styled(SkeletonBase)`
  height: 1rem;
  width: 6rem;
`;

const SummarySkeletonIcon = styled(SkeletonBase)`
  height: 1rem;
  width: 1rem;
`;

const SummarySkeletonValue = styled(SkeletonBase)`
  height: 2rem;
  width: 5rem;
  margin-bottom: 0.5rem;
`;

const SummarySkeletonChange = styled(SkeletonBase)`
  height: 1rem;
  width: 3rem;
`;

export function SummaryCardSkeleton() {
  return (
    <SummarySkeletonContainer>
      <SummarySkeletonHeader>
        <SummarySkeletonTitle />
        <SummarySkeletonIcon />
      </SummarySkeletonHeader>
      <SummarySkeletonValue />
      <SummarySkeletonChange />
    </SummarySkeletonContainer>
  );
}
