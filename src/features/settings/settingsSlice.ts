import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppSettings } from '@/types';

const initialState: AppSettings = {
  currency: 'USD',
  locale: 'en',
  biometricLockEnabled: false,
  theme: 'system',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setSettings(_state, action: PayloadAction<AppSettings>) {
      return action.payload;
    },
    updateSettings(state, action: PayloadAction<Partial<AppSettings>>) {
      return { ...state, ...action.payload };
    },
  },
});

export const { setSettings, updateSettings } = settingsSlice.actions;

export default settingsSlice.reducer;

export type SettingsState = AppSettings;
