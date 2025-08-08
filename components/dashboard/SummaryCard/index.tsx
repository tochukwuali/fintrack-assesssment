import { MoreHorizontal, TrendingUp, TrendingDown } from 'lucide-react';
import { ISummaryCard } from '@/types/transaction';
import { CardHeaderStyled, Value, TrendContainer } from './style';
import { Button } from '@/components/ui/Button';
import { Card, CardTitle, CardContent } from '@/components/ui/Card';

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
