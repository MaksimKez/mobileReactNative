import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';

export const selectProfilesState = (state: RootState) => state.profiles;
export const selectAllProfiles = (state: RootState) => state.profiles.items;
export const selectActiveProfileId = (state: RootState) => state.profiles.activeId;

export const selectActiveProfile = createSelector(
  [selectAllProfiles, selectActiveProfileId],
  (items, activeId) => items.find((p) => p.id === activeId) ?? items[0],
);

export const selectProfileById = (id: string) =>
  createSelector([selectAllProfiles], (items) => items.find((p) => p.id === id));
