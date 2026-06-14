import React, { useCallback } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { ScreenContainer, AppText, Card } from '@/shared/components/ui';
import { ProfileSwitcher } from '@/shared/components/ProfileSwitcher';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { saveSettings } from '@/features/settings/settingsThunks';
import { useResponsiveLayout, useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import { CURRENCIES } from '@/shared/constants';
import { hapticLight } from '@/shared/services/hapticsService';
import { borderRadius, spacing } from '@/shared/theme';
import type { AppSettings } from '@/types';

type OptionRowProps<T extends string> = {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
};

function OptionRow<T extends string>({ label, value, options, onChange }: OptionRowProps<T>) {
  const { colors } = useTheme();

  return (
    <Card style={styles.optionBlock}>
      <AppText variant="label" style={{ marginBottom: spacing.sm }}>
        {label}
      </AppText>
      <View style={styles.options}>
        {options.map((opt) => (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[
              styles.option,
              {
                backgroundColor: value === opt.value ? colors.primary : colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <AppText style={{ color: value === opt.value ? '#fff' : colors.text }}>
              {opt.label}
            </AppText>
          </Pressable>
        ))}
      </View>
    </Card>
  );
}

export function SettingsScreen() {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((s) => s.settings);
  const t = useStrings();
  const layout = useResponsiveLayout();

  const update = useCallback(
    async (changes: Partial<AppSettings>) => {
      await hapticLight();
      await dispatch(saveSettings(changes));
    },
    [dispatch],
  );

  return (
    <ScreenContainer
      horizontalPadding={layout.horizontalPadding}
      maxWidth={layout.contentMaxWidth}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <AppText variant="h1" style={styles.title}>
          {t.settings.title}
        </AppText>

        <Card style={styles.optionBlock}>
          <AppText variant="label" style={{ marginBottom: spacing.sm }}>
            {t.profiles.title}
          </AppText>
          <ProfileSwitcher />
        </Card>

        <OptionRow
          label={t.settings.currency}
          value={settings.currency}
          options={CURRENCIES.map((c) => ({ value: c, label: c }))}
          onChange={(currency) => update({ currency })}
        />

        <OptionRow
          label={t.settings.language}
          value={settings.locale}
          options={[
            { value: 'en' as const, label: t.settings.english },
            { value: 'ru' as const, label: t.settings.russian },
            { value: 'de' as const, label: t.settings.german },
          ]}
          onChange={(locale) => update({ locale })}
        />

        <OptionRow
          label={t.settings.theme}
          value={settings.theme}
          options={[
            { value: 'light' as const, label: t.settings.themeLight },
            { value: 'dark' as const, label: t.settings.themeDark },
            { value: 'system' as const, label: t.settings.themeSystem },
          ]}
          onChange={(theme) => update({ theme })}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingVertical: spacing.lg, paddingBottom: spacing.xl },
  title: { marginBottom: spacing.lg },
  optionBlock: { marginBottom: spacing.md },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  option: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
});
