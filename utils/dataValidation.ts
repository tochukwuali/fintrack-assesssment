import { ISummaryCard, ITransaction } from "@/types/transaction";

export function validateTransaction(data: any): ITransaction | null {
  try {
    if (!data || typeof data !== 'object') return null;
    
    const { id, date, remark, amount, currency, type } = data;
    
    // Validate required fields
    if (!id || !date || !remark || !amount || !currency || !type) return null;
    
    // Validate types
    if (typeof id !== 'string' || typeof date !== 'string' || 
        typeof remark !== 'string' || typeof amount !== 'string' || 
        typeof currency !== 'string') return null;
    
    // Validate transaction type
    if (type !== 'Credit' && type !== 'Debit') return null;
    
    // Validate date format
    if (isNaN(Date.parse(date))) return null;
    
    // Validate amount format (should contain numbers and currency symbols)
    if (!/^-?\$?[\d,]+\.?\d*$/.test(amount.replace(/\s/g, ''))) return null;
    
    return {
      id: String(id),
      date: String(date),
      remark: String(remark),
      amount: String(amount),
      currency: String(currency),
      type: type as 'Credit' | 'Debit'
    };
  } catch (error) {
    console.error('Transaction validation error:', error);
    return null;
  }
}

export function validateSummaryCard(data: any): ISummaryCard | null {
  try {
    if (!data || typeof data !== 'object') return null;
    
    const { title, value, change, trend } = data;
    
    if (!title || !value || !change || !trend) return null;
    if (typeof title !== 'string' || typeof value !== 'string' || 
        typeof change !== 'string') return null;
    if (trend !== 'up' && trend !== 'down') return null;
    
    return {
      title: String(title),
      value: String(value),
      change: String(change),
      trend: trend as 'up' | 'down'
    };
  } catch (error) {
    console.error('Summary card validation error:', error);
    return null;
  }
}

export function sanitizeTransactions(data: any[]): ITransaction[] {
  if (!Array.isArray(data)) return [];
  
  return data
    .map(validateTransaction)
    .filter((transaction): transaction is ITransaction => transaction !== null);
}

export function sanitizeSummaryData(data: any[]): ISummaryCard[] {
  if (!Array.isArray(data)) return [];
  
  return data
    .map(validateSummaryCard)
    .filter((card): card is ISummaryCard => card !== null);
}
