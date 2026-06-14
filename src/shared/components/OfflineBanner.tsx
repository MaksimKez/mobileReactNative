import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '@/shared/components/ui';
import { useAppSelector } from '@/app/store/hooks';
import { selectIsOnline, selectPendingSync } from '@/features/ui/uiSelectors';
import { useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import { spacing } from '@/shared/theme';

export const OfflineBanner = memo(function OfflineBanner() {
  const isOnline = useAppSelector(selectIsOnline);
  const pendingSync = useAppSelector(selectPendingSync);
  const { colors } = useTheme();
  const t = useStrings();
  const insets = useSafeAreaInsets();

  if (isOnline && !pendingSync) return null;

  const message = !isOnline
    ? t.offline.noConnection
    : t.offline.pendingSync;

  const backgroundColor = !isOnline ? colors.warning : colors.primary;

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor,
          paddingTop: insets.top + spacing.xs,
        },
      ]}
      accessibilityRole="text"
      accessibilityLabel={message}
    >
      <AppText style={styles.text}>{message}</AppText>
    </View>
  );
});

const styles = StyleSheet.create({
  banner: {
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontWeight: '600',
    textAlign: 'center',
  },
});
