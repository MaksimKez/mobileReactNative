import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AppText } from '@/shared/components/ui';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { persistAppState } from '@/app/store/persistenceThunks';
import { selectActiveProfileId, selectAllProfiles } from '@/features/profiles/profilesSelectors';
import { setActiveProfile } from '@/features/profiles/profilesSlice';
import { useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import { borderRadius, spacing } from '@/shared/theme';
import { hapticLight } from '@/shared/services/hapticsService';
import type { ProfileKind } from '@/types';

export const ProfileSwitcher = memo(function ProfileSwitcher() {
  const dispatch = useAppDispatch();
  const profiles = useAppSelector(selectAllProfiles);
  const activeId = useAppSelector(selectActiveProfileId);
  const { colors } = useTheme();
  const t = useStrings();

  const label = (kind: ProfileKind) => t.profiles[kind];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.row}
      >
        {profiles.map((profile) => {
          const isActive = profile.id === activeId;
          return (
            <Pressable
              key={profile.id}
              onPress={() => {
                if (profile.id === activeId) return;
                hapticLight();
                dispatch(setActiveProfile(profile.id));
                dispatch(persistAppState());
              }}
              style={[
                styles.chip,
                {
                  backgroundColor: isActive ? `${profile.color}33` : colors.surface,
                  borderColor: isActive ? profile.color : colors.border,
                },
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
            >
              <Text style={styles.icon}>{profile.icon}</Text>
              <AppText
                variant="label"
                style={[styles.label, { color: isActive ? profile.color : colors.text }]}
              >
                {label(profile.kind)}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexGrow: 0,
    flexShrink: 0,
    marginBottom: spacing.sm,
  },
  scroll: {
    flexGrow: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    height: 40,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
  icon: {
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'center',
  },
  label: {
    lineHeight: 20,
  },
});
