import React, { memo, useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '@/shared/components/ui';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { clearGlobalError } from '@/features/ui/uiSlice';
import { selectGlobalError } from '@/features/ui/uiSelectors';
import { useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import { spacing } from '@/shared/theme';

const AUTO_DISMISS_MS = 4000;

export const ToastBanner = memo(function ToastBanner() {
  const dispatch = useAppDispatch();
  const error = useAppSelector(selectGlobalError);
  const { colors } = useTheme();
  const t = useStrings();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => dispatch(clearGlobalError()), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [dispatch, error]);

  if (!error) return null;

  return (
    <View style={[styles.wrap, { top: insets.top + spacing.sm }]}>
      <Pressable
        onPress={() => dispatch(clearGlobalError())}
        style={[styles.banner, { backgroundColor: colors.danger }]}
        accessibilityRole="alert"
      >
        <AppText style={styles.text}>{error}</AppText>
        <AppText style={styles.dismiss}>{t.common.dismiss}</AppText>
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    zIndex: 100,
  },
  banner: {
    borderRadius: 12,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  text: { color: '#fff', flex: 1 },
  dismiss: { color: '#fff', fontWeight: '600' },
});
