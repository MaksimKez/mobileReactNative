import React, { useCallback } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenContainer, AppText, Card, Button } from '@/shared/components/ui';
import { SummaryCard, TransactionItem } from '@/shared/components/TransactionItem';
import { useAppSelector } from '@/app/store/hooks';
import { selectActiveProfileId } from '@/features/profiles/profilesSelectors';
import { ProfileSwitcher } from '@/shared/components/ProfileSwitcher';
import { formatCurrency, getLocaleTag } from '@/shared/utils/format';
import {
  selectFinanceSummary,
  selectRecentTransactions,
} from '@/features/transactions/transactionsSelectors';
import { useResponsiveLayout, useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import { spacing } from '@/shared/theme';
import type { RootStackParamList } from '@/app/navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const t = useStrings();
  const { colors } = useTheme();
  const layout = useResponsiveLayout();
  const summary = useAppSelector(selectFinanceSummary);
  const recent = useAppSelector(selectRecentTransactions);
  const currency = useAppSelector((s) => s.settings.currency);
  const locale = useAppSelector((s) => s.settings.locale);
  const activeProfileId = useAppSelector(selectActiveProfileId);
  const localeTag = getLocaleTag(locale);

  const openForm = useCallback(() => {
    navigation.navigate('TransactionForm');
  }, [navigation]);

  return (
    <ScreenContainer
      horizontalPadding={layout.horizontalPadding}
      maxWidth={layout.contentMaxWidth}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <AppText variant="h1" style={styles.title}>
          {t.home.title}
        </AppText>

        <AppText variant="label" style={{ color: colors.textSecondary, marginBottom: spacing.xs }}>
          {t.profiles.title}
        </AppText>
        <ProfileSwitcher />

        <Card style={styles.balanceCard}>
          <AppText variant="caption" style={{ color: colors.textSecondary }}>
            {t.home.balance}
          </AppText>
          <AppText variant="h1" style={{ color: colors.primary, marginTop: spacing.xs }}>
            {formatCurrency(summary.balance, currency, localeTag)}
          </AppText>
        </Card>

        <View style={[styles.summaryRow, layout.columns === 2 && styles.summaryRowWide]}>
          <SummaryCard label={t.home.income} amount={summary.totalIncome} variant="income" />
          <View style={{ width: spacing.sm }} />
          <SummaryCard label={t.home.expense} amount={summary.totalExpense} variant="expense" />
        </View>

        <View style={styles.sectionHeader}>
          <AppText variant="h3">{t.home.recent}</AppText>
          {recent.length > 0 ? (
            <Pressable onPress={() => navigation.navigate('MainTabs', { screen: 'Transactions' } as never)}>
              <AppText style={{ color: colors.primary }}>{t.home.seeAll}</AppText>
            </Pressable>
          ) : null}
        </View>

        {recent.length === 0 ? (
          <Card>
            <AppText style={{ textAlign: 'center', color: colors.textSecondary }}>
              {t.home.empty}
            </AppText>
            <Button title={t.home.addFirst} onPress={openForm} style={{ marginTop: spacing.md }} />
          </Card>
        ) : (
          <FlatList
            key={activeProfileId}
            data={recent}
            extraData={activeProfileId}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TransactionItem
                transaction={item}
                onPress={() => navigation.navigate('TransactionForm', { transactionId: item.id })}
              />
            )}
          />
        )}
      </ScrollView>

      {recent.length > 0 ? (
        <View style={styles.fabWrap}>
          <Button title="+" onPress={openForm} style={styles.fab} />
        </View>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 100, paddingTop: spacing.lg },
  title: { marginBottom: spacing.lg },
  balanceCard: { marginBottom: spacing.md },
  summaryRow: { flexDirection: 'row', marginBottom: spacing.lg },
  summaryRowWide: { flexWrap: 'wrap' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  fabWrap: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.md,
  },
  fab: { width: 56, height: 56, borderRadius: 28, paddingHorizontal: 0 },
});
