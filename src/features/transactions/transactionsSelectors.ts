import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import { selectActiveProfileId } from '@/features/profiles/profilesSelectors';
import { calculateSummary, groupTransactionsByDate } from '@/shared/utils/finance';

export const selectAllTransactions = (state: RootState) => state.transactions.items;

export const selectTransactionsStatus = (state: RootState) => state.transactions.status;

export const selectTransactionsError = (state: RootState) => state.transactions.error;

export const selectActiveProfileTransactions = createSelector(
  [selectAllTransactions, selectActiveProfileId],
  (items, profileId) => items.filter((tx) => tx.profileId === profileId),
);

export const selectFinanceSummary = createSelector(
  [selectActiveProfileTransactions],
  calculateSummary,
);

export const selectGroupedTransactions = createSelector(
  [selectActiveProfileTransactions],
  groupTransactionsByDate,
);

export const selectRecentTransactions = createSelector(
  [selectActiveProfileTransactions],
  (items) =>
    [...items]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5),
);

export const selectTransactionById = (id: string) =>
  createSelector([selectAllTransactions], (items) => items.find((t) => t.id === id));

export const selectTransactionsByType = (type: 'income' | 'expense') =>
  createSelector([selectActiveProfileTransactions], (items) =>
    items.filter((t) => t.type === type),
  );
