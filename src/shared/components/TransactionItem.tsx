import React, { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/shared/components/ui';
import { borderRadius, spacing } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/useTheme';
import { formatCurrency, formatDate, getLocaleTag } from '@/shared/utils/format';
import { useAppSelector } from '@/app/store/hooks';
import { selectCategoryById } from '@/features/categories/categoriesSelectors';
import type { Transaction } from '@/types';

interface TransactionItemProps {
  transaction: Transaction;
  onPress?: () => void;
  onLongPress?: () => void;
}

export const TransactionItem = memo(function TransactionItem({
  transaction,
  onPress,
  onLongPress,
}: TransactionItemProps) {
  const { colors } = useTheme();
  const currency = useAppSelector((s) => s.settings.currency);
  const locale = useAppSelector((s) => s.settings.locale);
  const category = useAppSelector(selectCategoryById(transaction.categoryId));

  const amountColor = transaction.type === 'income' ? colors.income : colors.expense;
  const prefix = transaction.type === 'income' ? '+' : '-';
  const localeTag = getLocaleTag(locale);

  const content = (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={[styles.iconWrap, { backgroundColor: `${category?.color ?? colors.primary}22` }]}>
        <AppText style={styles.icon}>{category?.icon ?? '💰'}</AppText>
      </View>
      <View style={styles.info}>
        <AppText variant="label">{category?.name ?? 'Unknown'}</AppText>
        {transaction.note ? (
          <AppText variant="caption" style={{ color: colors.textSecondary }}>
            {transaction.note}
          </AppText>
        ) : null}
        <AppText variant="caption" style={{ color: colors.textSecondary }}>
          {formatDate(transaction.date, localeTag)}
          {transaction.receiptUri ? '  🧾' : ''}
        </AppText>
      </View>
      <AppText variant="label" style={{ color: amountColor }}>
        {prefix}
        {formatCurrency(transaction.amount, currency, localeTag)}
      </AppText>
    </View>
  );

  if (!onPress) return content;

  return (
    <Pressable onPress={onPress} onLongPress={onLongPress} accessibilityRole="button">
      {content}
    </Pressable>
  );
});

interface SummaryCardProps {
  label: string;
  amount: number;
  variant: 'balance' | 'income' | 'expense';
}

export const SummaryCard = memo(function SummaryCard({
  label,
  amount,
  variant,
}: SummaryCardProps) {
  const { colors } = useTheme();
  const currency = useAppSelector((s) => s.settings.currency);
  const locale = useAppSelector((s) => s.settings.locale);
  const localeTag = getLocaleTag(locale);

  const accent = useMemo(() => {
    if (variant === 'income') return colors.income;
    if (variant === 'expense') return colors.expense;
    return colors.primary;
  }, [variant, colors]);

  return (
    <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText variant="caption" style={{ color: colors.textSecondary }}>
        {label}
      </AppText>
      <AppText variant="h3" style={{ color: accent, marginTop: spacing.xs }}>
        {formatCurrency(amount, currency, localeTag)}
      </AppText>
    </View>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  icon: { fontSize: 18, lineHeight: 22, textAlign: 'center' },
  info: { flex: 1, marginRight: spacing.sm },
  summaryCard: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    minWidth: 100,
  },
});
