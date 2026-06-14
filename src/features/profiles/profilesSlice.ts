import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { DEFAULT_ACTIVE_PROFILE_ID, DEFAULT_PROFILES } from '@/shared/constants';
import type { Profile, ProfilesState } from '@/types';

const initialState: ProfilesState = {
  items: DEFAULT_PROFILES,
  activeId: DEFAULT_ACTIVE_PROFILE_ID,
};

const profilesSlice = createSlice({
  name: 'profiles',
  initialState,
  reducers: {
    setProfiles(state, action: PayloadAction<ProfilesState>) {
      return action.payload;
    },
    setActiveProfile(state, action: PayloadAction<string>) {
      state.activeId = action.payload;
    },
  },
});

export const { setProfiles, setActiveProfile } = profilesSlice.actions;
export default profilesSlice.reducer;
