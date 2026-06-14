import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';

export const selectIsHydrated = (state: RootState) => state.ui.isHydrated;
export const selectGlobalError = (state: RootState) => state.ui.globalError;
export const selectIsOnline = (state: RootState) => state.ui.isOnline;
export const selectPendingSync = (state: RootState) => state.ui.pendingSync;
export const selectSyncStatus = (state: RootState) => state.ui.syncStatus;
export const selectLastSyncedAt = (state: RootState) => state.ui.lastSyncedAt;

export const selectHydrateStatus = (state: RootState) => state.ui.hydrateStatus;

export const selectAppStatus = createSelector(
  [
    selectIsHydrated,
    selectHydrateStatus,
    selectIsOnline,
    selectPendingSync,
    selectSyncStatus,
    selectGlobalError,
    selectLastSyncedAt,
  ],
  (isHydrated, hydrateStatus, isOnline, pendingSync, syncStatus, globalError, lastSyncedAt) => ({
    isHydrated,
    hydrateStatus,
    isOnline,
    pendingSync,
    syncStatus,
    globalError,
    lastSyncedAt,
    isReady: isHydrated && hydrateStatus !== 'loading',
  }),
);

export const selectShowOfflineBanner = createSelector(
  [selectIsOnline, selectPendingSync],
  (isOnline, pendingSync) => !isOnline || pendingSync,
);
