import { createListenerMiddleware } from '@reduxjs/toolkit';
import type { AppDispatch, RootState } from '@/app/store';
import { syncPendingChanges } from '@/app/store/persistenceThunks';
import { setOnlineStatus } from '@/features/ui/uiSlice';

export const networkListener = createListenerMiddleware();

networkListener.startListening({
  actionCreator: setOnlineStatus,
  effect: async (action, listenerApi) => {
    if (action.payload) {
      await (listenerApi.dispatch as AppDispatch)(syncPendingChanges());
    }
  },
});

export function startNetworkMonitoring(dispatch: AppDispatch) {
  const NetInfo = require('@react-native-community/netinfo').default;

  return NetInfo.addEventListener((state: { isConnected: boolean | null }) => {
    dispatch(setOnlineStatus(Boolean(state.isConnected)));
  });
}

export async function fetchInitialNetworkStatus(dispatch: AppDispatch) {
  const NetInfo = require('@react-native-community/netinfo').default;
  const state = await NetInfo.fetch();
  dispatch(setOnlineStatus(Boolean(state.isConnected)));
}
