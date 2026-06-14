import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ScreenContainer, AppText, Card } from '@/shared/components/ui';
import { SummaryCard } from '@/shared/components/TransactionItem';
import { useAppSelector } from '@/app/store/hooks';
import { selectFinanceSummary, selectActiveProfileTransactions } from '@/features/transactions/transactionsSelectors';
import { selectAllCategories } from '@/features/categories/categoriesSelectors';
import { useResponsiveLayout, useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import { formatCurrency, getLocaleTag } from '@/shared/utils/format';
import { spacing } from '@/shared/theme';

export function StatsScreen() {
  const t = useStrings();
  const { colors } = useTheme();
  const layout = useResponsiveLayout();
  const summary = useAppSelector(selectFinanceSummary);
  const transactions = useAppSelector(selectActiveProfileTransactions);
  const categories = useAppSelector(selectAllCategories);
  const currency = useAppSelector((s) => s.settings.currency);
  const locale = useAppSelector((s) => s.settings.locale);
  const localeTag = getLocaleTag(locale);

  const categoryStats = useMemo(() => {
    const totals = new Map<string, number>();

    for (const tx of transactions) {
      if (tx.type !== 'expense') continue;
      totals.set(tx.categoryId, (totals.get(tx.categoryId) ?? 0) + tx.amount);
    }

    return Array.from(totals.entries())
      .map(([categoryId, total]) => ({
        category: categories.find((c) => c.id === categoryId),
        total,
      }))
      .filter((item) => item.category)
      .sort((a, b) => b.total - a.total);
  }, [transactions, categories]);

  const maxTotal = categoryStats[0]?.total ?? 1;

  return (
    <ScreenContainer
      horizontalPadding={layout.horizontalPadding}
      maxWidth={layout.contentMaxWidth}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <AppText variant="h1" style={styles.title}>
          {t.stats.title}
        </AppText>

        <AppText variant="h3" style={styles.section}>
          {t.stats.overview}
        </AppText>
        <View style={[styles.summaryRow, layout.columns === 2 && styles.rowWide]}>
          <SummaryCard label={t.home.income} amount={summary.totalIncome} variant="income" />
          <View style={{ width: spacing.sm }} />
          <SummaryCard label={t.home.expense} amount={summary.totalExpense} variant="expense" />
        </View>

        <AppText variant="h3" style={styles.section}>
          {t.stats.byCategory}
        </AppText>

        {categoryStats.length === 0 ? (
          <Card>
            <AppText style={{ color: colors.textSecondary, textAlign: 'center' }}>
              {t.stats.noData}
            </AppText>
          </Card>
        ) : (
          categoryStats.map(({ category, total }) => (
            <Card key={category!.id} style={styles.statRow}>
              <View style={styles.statHeader}>
                <AppText variant="label">
                  {category!.icon} {category!.name}
                </AppText>
                <AppText variant="label">
                  {formatCurrency(total, currency, localeTag)}
                </AppText>
              </View>
              <View style={[styles.barTrack, { backgroundColor: colors.border }]}>
                <View
                  style={[
                    styles.barFill,
                    {
                      width: `${(total / maxTotal) * 100}%`,
                      backgroundColor: category!.color,
                    },
                  ]}
                />
              </View>
            </Card>
          ))
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingVertical: spacing.lg, paddingBottom: spacing.xl },
  title: { marginBottom: spacing.lg },
  section: { marginBottom: spacing.sm, marginTop: spacing.md },
  summaryRow: { flexDirection: 'row', marginBottom: spacing.md },
  rowWide: { flexWrap: 'wrap' },
  statRow: { marginBottom: spacing.sm },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  barTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
});
