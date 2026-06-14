import { configureStore } from '@reduxjs/toolkit';
import transactionsReducer from '@/features/transactions/transactionsSlice';
import categoriesReducer from '@/features/categories/categoriesSlice';
import settingsReducer from '@/features/settings/settingsSlice';
import profilesReducer from '@/features/profiles/profilesSlice';
import uiReducer from '@/features/ui/uiSlice';
import { errorMiddleware } from '@/app/store/errorMiddleware';
import { networkListener } from '@/app/store/networkListener';

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    categories: categoriesReducer,
    settings: settingsReducer,
    profiles: profilesReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
      .prepend(networkListener.middleware)
      .concat(errorMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
