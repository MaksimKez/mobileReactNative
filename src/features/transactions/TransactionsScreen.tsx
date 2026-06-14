import React, { useCallback } from 'react';
import { Alert, SectionList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenContainer, AppText, Button } from '@/shared/components/ui';
import { ProfileSwitcher } from '@/shared/components/ProfileSwitcher';
import { TransactionItem } from '@/shared/components/TransactionItem';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { selectActiveProfileId } from '@/features/profiles/profilesSelectors';
import { selectGroupedTransactions } from '@/features/transactions/transactionsSelectors';
import { deleteTransaction } from '@/features/transactions/transactionsThunks';
import { useResponsiveLayout, useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import { formatDate, getLocaleTag } from '@/shared/utils/format';
import { hapticSuccess } from '@/shared/services/hapticsService';
import { spacing } from '@/shared/theme';
import type { RootStackParamList } from '@/app/navigation/types';
import type { Transaction } from '@/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function TransactionsScreen() {
  const navigation = useNavigation<Nav>();
  const dispatch = useAppDispatch();
  const t = useStrings();
  const { colors } = useTheme();
  const layout = useResponsiveLayout();
  const activeProfileId = useAppSelector(selectActiveProfileId);
  const sections = useAppSelector(selectGroupedTransactions);
  const locale = useAppSelector((s) => s.settings.locale);
  const localeTag = getLocaleTag(locale);

  const handleDelete = useCallback(
    (transaction: Transaction) => {
      Alert.alert(t.transactions.delete, t.transactions.deleteConfirm, [
        { text: t.transactions.cancel, style: 'cancel' },
        {
          text: t.transactions.delete,
          style: 'destructive',
          onPress: async () => {
            await dispatch(deleteTransaction(transaction.id));
            await hapticSuccess();
          },
        },
      ]);
    },
    [dispatch, t],
  );

  return (
    <ScreenContainer
      horizontalPadding={layout.horizontalPadding}
      maxWidth={layout.contentMaxWidth}
      style={styles.container}
    >
      <View style={styles.header}>
        <AppText variant="h1">{t.transactions.title}</AppText>
        <Button
          title="+"
          onPress={() => navigation.navigate('TransactionForm')}
          style={styles.addBtn}
        />
      </View>

      <ProfileSwitcher />

      <SectionList
        key={activeProfileId}
        style={styles.list}
        sections={sections}
        extraData={activeProfileId}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled
        initialNumToRender={12}
        maxToRenderPerBatch={10}
        windowSize={7}
        ListEmptyComponent={
          <AppText style={{ color: colors.textSecondary, textAlign: 'center', marginTop: spacing.xl }}>
            {t.transactions.empty}
          </AppText>
        }
        renderSectionHeader={({ section: { title } }) => (
          <View style={[styles.sectionHeader, { backgroundColor: colors.background }]}>
            <AppText variant="label" style={{ color: colors.textSecondary }}>
              {formatDate(title, localeTag)}
            </AppText>
          </View>
        )}
        renderItem={({ item }) => (
          <TransactionItem
            transaction={item}
            onPress={() => navigation.navigate('TransactionForm', { transactionId: item.id })}
            onLongPress={() => handleDelete(item)}
          />
        )}
        contentContainerStyle={sections.length === 0 ? styles.emptyList : styles.listContent}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  addBtn: { width: 44, height: 44, paddingHorizontal: 0, minHeight: 44 },
  list: { flex: 1 },
  listContent: { paddingBottom: spacing.lg },
  sectionHeader: { paddingVertical: spacing.sm },
  emptyList: { flexGrow: 1 },
});
