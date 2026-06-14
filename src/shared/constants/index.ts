import type { Category, Profile, TransactionType } from '@/types';

export const STORAGE_KEYS = {
  FINANCE_DATA: '@financial_tracking/data',
  SECURE_PIN: 'financial_tracking_pin_hash',
} as const;

export const DEFAULT_CURRENCY = 'USD';

export const DEFAULT_PROFILES: Profile[] = [
  { id: 'profile-personal', kind: 'personal', icon: '👤', color: '#6366f1' },
  { id: 'profile-work', kind: 'work', icon: '💼', color: '#0ea5e9' },
  { id: 'profile-family', kind: 'family', icon: '👨‍👩‍👧', color: '#22c55e' },
];

export const DEFAULT_ACTIVE_PROFILE_ID = DEFAULT_PROFILES[0].id;

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-salary', name: 'Salary', icon: '💼', color: '#22c55e', type: 'income' },
  { id: 'cat-freelance', name: 'Freelance', icon: '💻', color: '#10b981', type: 'income' },
  { id: 'cat-investment', name: 'Investment', icon: '📈', color: '#14b8a6', type: 'income' },
  { id: 'cat-food', name: 'Food', icon: '🍔', color: '#ef4444', type: 'expense' },
  { id: 'cat-transport', name: 'Transport', icon: '🚌', color: '#f97316', type: 'expense' },
  { id: 'cat-shopping', name: 'Shopping', icon: '🛍️', color: '#ec4899', type: 'expense' },
  { id: 'cat-bills', name: 'Bills', icon: '📄', color: '#6366f1', type: 'expense' },
  { id: 'cat-entertainment', name: 'Entertainment', icon: '🎬', color: '#8b5cf6', type: 'expense' },
];

export const CATEGORY_ICONS = ['💼', '💻', '📈', '🍔', '🚌', '🛍️', '📄', '🎬', '🏠', '💊', '🎓', '✈️'];

export const CATEGORY_COLORS = [
  '#22c55e', '#10b981', '#14b8a6', '#ef4444', '#f97316',
  '#ec4899', '#6366f1', '#8b5cf6', '#0ea5e9', '#eab308',
];

export const TRANSACTION_TYPES: TransactionType[] = ['income', 'expense'];

export const CURRENCIES = ['USD', 'EUR', 'RUB', 'GBP', 'JPY'] as const;
