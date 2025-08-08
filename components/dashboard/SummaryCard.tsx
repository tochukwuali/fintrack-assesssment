import styled from 'styled-components';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { MoreHorizontal, TrendingUp, TrendingDown } from 'lucide-react';
import { ISummaryCard } from '@/types/transaction';

const CardHeaderStyled = styled(CardHeader)`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const Value = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.gray[900]};
  font-family: 'Public Sans', sans-serif;
  margin-bottom: ${({ theme }) => theme.spacing[2]};
`;

const TrendContainer = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$trend',
})<{ $trend: 'up' | 'down' }>`
  display: flex;
  align-items: center;
  font-size: 0.875rem;
  color: ${({ $trend }) => 
    $trend === 'up' ? '#22c55e' : '#ef4444'};
  font-family: 'Public Sans', sans-serif;
`;

export default function SummaryCard({ title, value, change, trend }: ISummaryCard) {
  const TrendIcon = trend === 'up' ? TrendingUp : TrendingDown;

  return (
    <Card>
      <CardHeaderStyled>
        <CardTitle>{title}</CardTitle>
        <Button variant="ghost" size="sm" style={{ padding: '0.25rem', color: 'black' }}>
          <MoreHorizontal size={16} />
        </Button>
      </CardHeaderStyled>
      <CardContent>
        <Value>{value}</Value>
        <TrendContainer $trend={trend}>
          <TrendIcon size={12} style={{ marginRight: '4px' }} />
          {change}
        </TrendContainer>
      </CardContent>
    </Card>
  );
}
