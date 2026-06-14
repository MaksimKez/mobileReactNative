import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import type { TransactionType } from '@/types';

export const selectAllCategories = (state: RootState) => state.categories.items;

export const selectCategoriesByType = (type: TransactionType) =>
  createSelector([selectAllCategories], (items) => items.filter((c) => c.type === type));

export const selectCategoryById = (id: string) =>
  createSelector([selectAllCategories], (items) => items.find((c) => c.id === id));
