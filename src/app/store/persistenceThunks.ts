import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AppDispatch, RootState } from '@/app/store';
import { loadPersistedState, savePersistedState } from '@/shared/services/storageService';
import { getErrorMessage } from '@/shared/utils/error';
import { migratePersistedState } from '@/shared/utils/migration';
import {
  markSyncFailed,
  markSyncStarted,
  markSyncSucceeded,
  setHydrateStatus,
  setPendingSync,
} from '@/features/ui/uiSlice';
import { setTransactions } from '@/features/transactions/transactionsSlice';
import { setCategories } from '@/features/categories/categoriesSlice';
import { setSettings } from '@/features/settings/settingsSlice';
import { setProfiles } from '@/features/profiles/profilesSlice';

export const persistAppState = createAsyncThunk<
  void,
  void,
  { dispatch: AppDispatch; state: RootState; rejectValue: string }
>('app/persist', async (_, { dispatch, getState, rejectWithValue }) => {
  dispatch(markSyncStarted());
  try {
    const state = getState();
    await savePersistedState({
      transactions: state.transactions.items,
      categories: state.categories.items,
      settings: state.settings,
      profiles: state.profiles,
    });
    dispatch(markSyncSucceeded());
    dispatch(setPendingSync(false));
  } catch (error) {
    const message = getErrorMessage(error, 'Failed to save data');
    dispatch(markSyncFailed(message));
    dispatch(setPendingSync(true));
    return rejectWithValue(message);
  }
});

export const hydrateApp = createAsyncThunk<
  void,
  void,
  { dispatch: AppDispatch; rejectValue: string }
>('app/hydrate', async (_, { dispatch, rejectWithValue }) => {
  dispatch(setHydrateStatus('loading'));
  try {
    const raw = await loadPersistedState();
    const persisted = migratePersistedState(raw);
    dispatch(setTransactions(persisted.transactions));
    dispatch(setCategories(persisted.categories));
    dispatch(setSettings(persisted.settings));
    dispatch(setProfiles(persisted.profiles));
    dispatch(markSyncSucceeded());
    dispatch(setHydrateStatus('succeeded'));
  } catch (error) {
    dispatch(setHydrateStatus('failed'));
    return rejectWithValue(getErrorMessage(error, 'Failed to load data'));
  }
});

export const syncPendingChanges = createAsyncThunk<
  void,
  void,
  { dispatch: AppDispatch; state: RootState }
>('app/syncPending', async (_, { dispatch, getState }) => {
  if (!getState().ui.pendingSync) return;
  await dispatch(persistAppState());
});
