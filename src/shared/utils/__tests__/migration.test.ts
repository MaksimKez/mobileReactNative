import { migratePersistedState } from '@/shared/utils/migration';

describe('migratePersistedState', () => {
  it('adds default profiles and profileId to legacy transactions', () => {
    const result = migratePersistedState({
      transactions: [
        {
          id: '1',
          amount: 10,
          type: 'expense',
          categoryId: 'cat-food',
          note: '',
          date: '2026-01-01T00:00:00.000Z',
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:00.000Z',
        } as never,
      ],
    });

    expect(result.profiles.items).toHaveLength(3);
    expect(result.transactions[0].profileId).toBe('profile-personal');
    expect(result.transactions[0].receiptUri).toBeNull();
  });
});
