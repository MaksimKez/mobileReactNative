import type { FinanceSummary, Transaction } from '@/types';

export function calculateSummary(transactions: Transaction[]): FinanceSummary {
  return transactions.reduce(
    (acc, tx) => {
      if (tx.type === 'income') {
        acc.totalIncome += tx.amount;
      } else {
        acc.totalExpense += tx.amount;
      }
      acc.balance = acc.totalIncome - acc.totalExpense;
      return acc;
    },
    { totalIncome: 0, totalExpense: 0, balance: 0 },
  );
}

export function groupTransactionsByDate(
  transactions: Transaction[],
): { title: string; data: Transaction[] }[] {
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const groups = new Map<string, Transaction[]>();

  for (const tx of sorted) {
    const key = tx.date.slice(0, 10);
    const existing = groups.get(key) ?? [];
    existing.push(tx);
    groups.set(key, existing);
  }

  return Array.from(groups.entries()).map(([date, data]) => ({
    title: date,
    data,
  }));
}
