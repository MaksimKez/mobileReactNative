import transactionsReducer, {
  addTransaction,
  removeTransaction,
  setTransactions,
} from '@/features/transactions/transactionsSlice';
import type { Transaction } from '@/types';

const sample: Transaction = {
  id: 'tx-1',
  amount: 100,
  type: 'income',
  categoryId: 'cat-salary',
  profileId: 'profile-personal',
  note: 'Test',
  date: '2026-06-01T00:00:00.000Z',
  receiptUri: null,
  createdAt: '2026-06-01T00:00:00.000Z',
  updatedAt: '2026-06-01T00:00:00.000Z',
};

describe('transactionsSlice', () => {
  it('adds a transaction to the beginning', () => {
    const state = transactionsReducer(undefined, addTransaction(sample));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe('tx-1');
  });

  it('replaces transactions list', () => {
    const state = transactionsReducer(undefined, setTransactions([sample]));
    expect(state.items).toHaveLength(1);
  });

  it('removes a transaction by id', () => {
    const initial = transactionsReducer(undefined, setTransactions([sample]));
    const state = transactionsReducer(initial, removeTransaction('tx-1'));
    expect(state.items).toHaveLength(0);
  });
});
