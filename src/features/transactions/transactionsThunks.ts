import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AppDispatch, RootState } from '@/app/store';
import { persistAppState } from '@/app/store/persistenceThunks';
import { deleteReceipt } from '@/shared/services/receiptService';
import { generateId } from '@/shared/utils/format';
import { getErrorMessage } from '@/shared/utils/error';
import type { Transaction } from '@/types';
import {
  addTransaction,
  removeTransaction,
  updateTransaction,
} from './transactionsSlice';

export { hydrateApp, syncPendingChanges } from '@/app/store/persistenceThunks';

type SavePayload = Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'> & { id?: string };

export const saveTransaction = createAsyncThunk<
  Transaction,
  SavePayload,
  { dispatch: AppDispatch; state: RootState; rejectValue: string }
>('transactions/save', async (payload, { dispatch, getState, rejectWithValue }) => {
  try {
    const now = new Date().toISOString();
    const isEdit = Boolean(payload.id);
    const existing = isEdit
      ? getState().transactions.items.find((t) => t.id === payload.id)
      : undefined;

    const transaction: Transaction = {
      id: payload.id ?? generateId('tx'),
      amount: payload.amount,
      type: payload.type,
      categoryId: payload.categoryId,
      profileId: payload.profileId,
      note: payload.note,
      date: payload.date,
      receiptUri: payload.receiptUri,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };

    if (isEdit && existing?.receiptUri && existing.receiptUri !== transaction.receiptUri) {
      await deleteReceipt(existing.receiptUri);
    }

    if (isEdit) {
      dispatch(updateTransaction(transaction));
    } else {
      dispatch(addTransaction(transaction));
    }

    await dispatch(persistAppState()).unwrap();
    return transaction;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Failed to save transaction'));
  }
});

export const deleteTransaction = createAsyncThunk<
  string,
  string,
  { dispatch: AppDispatch; state: RootState; rejectValue: string }
>('transactions/delete', async (id, { dispatch, getState, rejectWithValue }) => {
  try {
    const existing = getState().transactions.items.find((t) => t.id === id);
    dispatch(removeTransaction(id));
    await deleteReceipt(existing?.receiptUri);
    await dispatch(persistAppState()).unwrap();
    return id;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Failed to delete transaction'));
  }
});
