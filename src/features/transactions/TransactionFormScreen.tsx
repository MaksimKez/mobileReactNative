import React, { useCallback, useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenContainer, AppText, Button } from '@/shared/components/ui';
import { InputField } from '@/shared/components/InputField';
import { ReceiptPicker } from '@/shared/components/ReceiptPicker';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { selectCategoriesByType } from '@/features/categories/categoriesSelectors';
import { selectActiveProfileId } from '@/features/profiles/profilesSelectors';
import { deleteTransaction, saveTransaction } from '@/features/transactions/transactionsThunks';
import { useResponsiveLayout, useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import { parseAmount } from '@/shared/utils/format';
import { hapticError, hapticSuccess } from '@/shared/services/hapticsService';
import { borderRadius, spacing } from '@/shared/theme';
import type { RootStackParamList } from '@/app/navigation/types';
import type { TransactionType } from '@/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type FormRoute = RouteProp<RootStackParamList, 'TransactionForm'>;

export function TransactionFormScreen() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<FormRoute>();
  const dispatch = useAppDispatch();
  const t = useStrings();
  const { colors } = useTheme();
  const layout = useResponsiveLayout();
  const activeProfileId = useAppSelector(selectActiveProfileId);

  const transactionId = route.params?.transactionId;
  const existing = useAppSelector((state) =>
    transactionId
      ? state.transactions.items.find((item) => item.id === transactionId)
      : undefined,
  );

  const [type, setType] = useState<TransactionType>(existing?.type ?? 'expense');
  const [amount, setAmount] = useState(existing ? String(existing.amount) : '');
  const [categoryId, setCategoryId] = useState(existing?.categoryId ?? '');
  const [note, setNote] = useState(existing?.note ?? '');
  const [receiptUri, setReceiptUri] = useState<string | null>(existing?.receiptUri ?? null);
  const [date, setDate] = useState(
    existing?.date.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
  );
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ amount?: string; category?: string }>({});

  const categories = useAppSelector(selectCategoriesByType(type));

  const isValid = useMemo(() => {
    const parsed = parseAmount(amount);
    return parsed !== null && categoryId.length > 0;
  }, [amount, categoryId]);

  const handleSave = useCallback(async () => {
    const parsed = parseAmount(amount);
    const nextErrors: typeof errors = {};

    if (parsed === null) nextErrors.amount = t.form.amountRequired;
    if (!categoryId) nextErrors.category = t.form.categoryRequired;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      await hapticError();
      return;
    }

    setLoading(true);
    try {
      await dispatch(
        saveTransaction({
          id: transactionId,
          amount: parsed!,
          type,
          categoryId,
          profileId: existing?.profileId ?? activeProfileId,
          note: note.trim(),
          date: new Date(date).toISOString(),
          receiptUri,
        }),
      ).unwrap();
      await hapticSuccess();
      navigation.goBack();
    } catch {
      await hapticError();
      Alert.alert(t.common.error);
    } finally {
      setLoading(false);
    }
  }, [
    amount,
    activeProfileId,
    categoryId,
    date,
    dispatch,
    existing?.profileId,
    navigation,
    note,
    receiptUri,
    t,
    transactionId,
    type,
  ]);

  const handleDelete = useCallback(() => {
    if (!transactionId) return;

    Alert.alert(t.transactions.delete, t.transactions.deleteConfirm, [
      { text: t.transactions.cancel, style: 'cancel' },
      {
        text: t.transactions.delete,
        style: 'destructive',
        onPress: async () => {
          await dispatch(deleteTransaction(transactionId));
          await hapticSuccess();
          navigation.goBack();
        },
      },
    ]);
  }, [dispatch, navigation, t, transactionId]);

  return (
    <ScreenContainer
      horizontalPadding={layout.horizontalPadding}
      maxWidth={layout.contentMaxWidth}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <AppText variant="label" style={{ marginBottom: spacing.sm }}>
          {t.form.type}
        </AppText>
        <View style={styles.typeRow}>
          {(['income', 'expense'] as TransactionType[]).map((value) => (
            <Pressable
              key={value}
              onPress={() => {
                setType(value);
                setCategoryId('');
              }}
              style={[
                styles.typeBtn,
                {
                  backgroundColor: type === value ? colors.primary : colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <AppText style={{ color: type === value ? '#fff' : colors.text }}>
                {value === 'income' ? t.form.income : t.form.expense}
              </AppText>
            </Pressable>
          ))}
        </View>

        <InputField
          label={t.form.amount}
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          error={errors.amount}
        />

        <InputField label={t.form.date} value={date} onChangeText={setDate} />

        <AppText variant="label" style={{ marginBottom: spacing.sm }}>
          {t.form.category}
        </AppText>
        <View style={styles.categories}>
          {categories.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={() => setCategoryId(cat.id)}
              style={[
                styles.categoryChip,
                {
                  borderColor: categoryId === cat.id ? cat.color : colors.border,
                  backgroundColor:
                    categoryId === cat.id ? `${cat.color}22` : colors.surface,
                },
              ]}
            >
              <AppText>{cat.icon}</AppText>
              <AppText variant="caption">{cat.name}</AppText>
            </Pressable>
          ))}
        </View>
        {errors.category ? (
          <AppText variant="caption" style={{ color: colors.danger }}>
            {errors.category}
          </AppText>
        ) : null}

        <InputField
          label={t.form.note}
          value={note}
          onChangeText={setNote}
          multiline
        />

        <ReceiptPicker receiptUri={receiptUri} onChange={setReceiptUri} />

        <Button
          title={t.transactions.save}
          onPress={handleSave}
          loading={loading}
          disabled={!isValid}
          style={{ marginTop: spacing.md }}
        />

        {transactionId ? (
          <Button
            title={t.transactions.delete}
            variant="danger"
            onPress={handleDelete}
            style={{ marginTop: spacing.sm }}
          />
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingVertical: spacing.lg, paddingBottom: spacing.xl },
  typeRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  typeBtn: {
    flex: 1,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
});
