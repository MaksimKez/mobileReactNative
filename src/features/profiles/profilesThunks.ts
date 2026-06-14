import { createAsyncThunk } from '@reduxjs/toolkit';
import type { AppDispatch } from '@/app/store';
import { persistAppState } from '@/app/store/persistenceThunks';
import { setActiveProfile } from './profilesSlice';

export const switchProfile = createAsyncThunk<
  string,
  string,
  { dispatch: AppDispatch }
>('profiles/switch', async (profileId, { dispatch }) => {
  dispatch(setActiveProfile(profileId));
  await dispatch(persistAppState());
  return profileId;
});
