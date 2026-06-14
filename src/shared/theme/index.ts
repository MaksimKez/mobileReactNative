export const colors = {
  primary: '#6366f1',
  primaryDark: '#4f46e5',
  success: '#22c55e',
  danger: '#ef4444',
  warning: '#f59e0b',
  income: '#22c55e',
  expense: '#ef4444',

  light: {
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    textSecondary: '#64748b',
    border: '#e2e8f0',
    card: '#ffffff',
    tabBar: '#ffffff',
    overlay: 'rgba(15, 23, 42, 0.5)',
  },

  dark: {
    background: '#0f172a',
    surface: '#1e293b',
    text: '#f1f5f9',
    textSecondary: '#94a3b8',
    border: '#334155',
    card: '#1e293b',
    tabBar: '#1e293b',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const typography = {
  h1: { fontSize: 28, fontWeight: '700' as const, lineHeight: 34 },
  h2: { fontSize: 22, fontWeight: '600' as const, lineHeight: 28 },
  h3: { fontSize: 18, fontWeight: '600' as const, lineHeight: 24 },
  body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  label: { fontSize: 14, fontWeight: '500' as const, lineHeight: 20 },
} as const;

export type ColorScheme = 'light' | 'dark';

export function getThemeColors(scheme: ColorScheme) {
  return {
    ...colors,
    ...colors[scheme],
  };
}

export type ThemeColors = ReturnType<typeof getThemeColors>;
