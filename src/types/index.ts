export type TransactionType = 'income' | 'expense';
export type ProfileKind = 'personal' | 'work' | 'family';
export type AppLocale = 'en' | 'ru' | 'de';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: TransactionType;
}

export interface Profile {
  id: string;
  kind: ProfileKind;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  profileId: string;
  note: string;
  date: string;
  receiptUri: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  currency: string;
  locale: AppLocale;
  biometricLockEnabled: boolean;
  theme: 'light' | 'dark' | 'system';
}

export interface ProfilesState {
  items: Profile[];
  activeId: string;
}

export interface FinanceSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export interface PersistedState {
  transactions: Transaction[];
  categories: Category[];
  settings: AppSettings;
  profiles: ProfilesState;
}

export type AsyncStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface RootState {
  transactions: import('../features/transactions/transactionsSlice').TransactionsState;
  categories: import('../features/categories/categoriesSlice').CategoriesState;
  settings: import('../features/settings/settingsSlice').SettingsState;
  profiles: import('../types').ProfilesState;
  ui: import('../features/ui/uiSlice').UiState;
}
