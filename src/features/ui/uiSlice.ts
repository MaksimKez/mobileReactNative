import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AsyncStatus } from '@/types';

export interface UiState {
  isHydrated: boolean;
  hydrateStatus: AsyncStatus;
  globalError: string | null;
  isOnline: boolean;
  pendingSync: boolean;
  syncStatus: AsyncStatus;
  lastSyncedAt: string | null;
  syncError: string | null;
}

const initialState: UiState = {
  isHydrated: false,
  hydrateStatus: 'idle',
  globalError: null,
  isOnline: true,
  pendingSync: false,
  syncStatus: 'idle',
  lastSyncedAt: null,
  syncError: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setHydrated(state, action: PayloadAction<boolean>) {
      state.isHydrated = action.payload;
    },
    setHydrateStatus(state, action: PayloadAction<AsyncStatus>) {
      state.hydrateStatus = action.payload;
    },
    setGlobalError(state, action: PayloadAction<string | null>) {
      state.globalError = action.payload;
    },
    clearGlobalError(state) {
      state.globalError = null;
    },
    setOnlineStatus(state, action: PayloadAction<boolean>) {
      state.isOnline = action.payload;
    },
    setPendingSync(state, action: PayloadAction<boolean>) {
      state.pendingSync = action.payload;
    },
    markSyncStarted(state) {
      state.syncStatus = 'loading';
      state.syncError = null;
    },
    markSyncSucceeded(state) {
      state.syncStatus = 'succeeded';
      state.lastSyncedAt = new Date().toISOString();
      state.syncError = null;
    },
    markSyncFailed(state, action: PayloadAction<string>) {
      state.syncStatus = 'failed';
      state.syncError = action.payload;
    },
  },
});

export const {
  setHydrated,
  setHydrateStatus,
  setGlobalError,
  clearGlobalError,
  setOnlineStatus,
  setPendingSync,
  markSyncStarted,
  markSyncSucceeded,
  markSyncFailed,
} = uiSlice.actions;

export default uiSlice.reducer;
