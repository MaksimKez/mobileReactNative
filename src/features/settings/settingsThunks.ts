import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AppDispatch, RootState } from '@/app/store';
import { persistAppState } from '@/app/store/persistenceThunks';
import { getErrorMessage } from '@/shared/utils/error';
import type { AppSettings } from '@/types';
import { updateSettings } from './settingsSlice';

export const saveSettings = createAsyncThunk<
  AppSettings,
  Partial<AppSettings>,
  { dispatch: AppDispatch; state: RootState; rejectValue: string }
>('settings/save', async (changes, { dispatch, getState, rejectWithValue }) => {
  try {
    dispatch(updateSettings(changes));
    await dispatch(persistAppState()).unwrap();
    return getState().settings;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Failed to save settings'));
  }
});
