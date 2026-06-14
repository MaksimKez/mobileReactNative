import { configureStore } from '@reduxjs/toolkit';
import uiReducer from '@/features/ui/uiSlice';
import transactionsReducer from '@/features/transactions/transactionsSlice';
import categoriesReducer from '@/features/categories/categoriesSlice';
import settingsReducer from '@/features/settings/settingsSlice';
import profilesReducer from '@/features/profiles/profilesSlice';
import { errorMiddleware } from '@/app/store/errorMiddleware';
import { networkListener } from '@/app/store/networkListener';
import { persistAppState } from '@/app/store/persistenceThunks';
import * as storageService from '@/shared/services/storageService';

jest.spyOn(storageService, 'savePersistedState');

function createTestStore() {
  return configureStore({
    reducer: {
      transactions: transactionsReducer,
      categories: categoriesReducer,
      settings: settingsReducer,
      profiles: profilesReducer,
      ui: uiReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ serializableCheck: false })
        .prepend(networkListener.middleware)
        .concat(errorMiddleware),
  });
}

describe('persistAppState', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('marks sync succeeded on successful save', async () => {
    (storageService.savePersistedState as jest.Mock).mockResolvedValue(undefined);
    const store = createTestStore();

    await store.dispatch(persistAppState());

    expect(store.getState().ui.syncStatus).toBe('succeeded');
    expect(store.getState().ui.pendingSync).toBe(false);
  });

  it('marks pending sync and global error on failure', async () => {
    (storageService.savePersistedState as jest.Mock).mockRejectedValue(new Error('Disk full'));
    const store = createTestStore();

    await store.dispatch(persistAppState());

    expect(store.getState().ui.pendingSync).toBe(true);
    expect(store.getState().ui.globalError).toBe('Disk full');
  });
});
