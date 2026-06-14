import type { PersistedState } from '@/types';
import {
  DEFAULT_ACTIVE_PROFILE_ID,
  DEFAULT_CATEGORIES,
  DEFAULT_PROFILES,
} from '@/shared/constants';

const defaultSettings: PersistedState['settings'] = {
  currency: 'USD',
  locale: 'en',
  biometricLockEnabled: false,
  theme: 'system',
};

export function migratePersistedState(raw: Partial<PersistedState> | null): PersistedState {
  const profiles = raw?.profiles ?? {
    items: DEFAULT_PROFILES,
    activeId: DEFAULT_ACTIVE_PROFILE_ID,
  };

  const activeId = profiles.items.some((p) => p.id === profiles.activeId)
    ? profiles.activeId
    : DEFAULT_ACTIVE_PROFILE_ID;

  const transactions = (raw?.transactions ?? []).map((tx) => ({
    ...tx,
    profileId: (tx as { profileId?: string }).profileId ?? activeId,
    receiptUri: (tx as { receiptUri?: string | null }).receiptUri ?? null,
  }));

  return {
    transactions,
    categories: raw?.categories ?? DEFAULT_CATEGORIES,
    settings: raw?.settings ?? defaultSettings,
    profiles: { items: profiles.items.length ? profiles.items : DEFAULT_PROFILES, activeId },
  };
}
