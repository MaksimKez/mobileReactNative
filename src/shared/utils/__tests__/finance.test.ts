import { calculateSummary, groupTransactionsByDate } from '@/shared/utils/finance';
import type { Transaction } from '@/types';

const transactions: Transaction[] = [
  {
    id: '1',
    amount: 1000,
    type: 'income',
    categoryId: 'cat-salary',
    profileId: 'profile-personal',
    note: '',
    date: '2026-06-02T00:00:00.000Z',
    receiptUri: null,
    createdAt: '2026-06-02T00:00:00.000Z',
    updatedAt: '2026-06-02T00:00:00.000Z',
  },
  {
    id: '2',
    amount: 200,
    type: 'expense',
    categoryId: 'cat-food',
    profileId: 'profile-personal',
    note: '',
    date: '2026-06-01T00:00:00.000Z',
    receiptUri: null,
    createdAt: '2026-06-01T00:00:00.000Z',
    updatedAt: '2026-06-01T00:00:00.000Z',
  },
];

describe('finance utils', () => {
  it('calculates summary correctly', () => {
    expect(calculateSummary(transactions)).toEqual({
      totalIncome: 1000,
      totalExpense: 200,
      balance: 800,
    });
  });

  it('groups transactions by date', () => {
    const groups = groupTransactionsByDate(transactions);
    expect(groups).toHaveLength(2);
    expect(groups[0].title).toBe('2026-06-02');
    expect(groups[0].data).toHaveLength(1);
  });
});
