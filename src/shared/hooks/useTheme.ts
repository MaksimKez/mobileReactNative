import { useMemo } from 'react';
import { useColorScheme, useWindowDimensions } from 'react-native';
import { useAppSelector } from '@/app/store/hooks';
import { getThemeColors, type ColorScheme, type ThemeColors } from '@/shared/theme';

export interface ResponsiveLayout {
  isTablet: boolean;
  isLandscape: boolean;
  columns: 1 | 2;
  contentMaxWidth: number | undefined;
  horizontalPadding: number;
}

export function useTheme(): { colorScheme: ColorScheme; colors: ThemeColors } {
  const systemScheme = useColorScheme();
  const themeSetting = useAppSelector((s) => s.settings.theme);

  const colorScheme: ColorScheme = useMemo(() => {
    if (themeSetting === 'system') {
      return systemScheme === 'dark' ? 'dark' : 'light';
    }
    return themeSetting === 'dark' ? 'dark' : 'light';
  }, [systemScheme, themeSetting]);

  const colors = useMemo(() => getThemeColors(colorScheme), [colorScheme]);

  return { colorScheme, colors };
}

export function useResponsiveLayout(): ResponsiveLayout {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isTablet = Math.min(width, height) >= 600;

  return useMemo(
    () => ({
      isTablet,
      isLandscape,
      columns: isTablet && isLandscape ? 2 : 1,
      contentMaxWidth: isTablet ? 720 : undefined,
      horizontalPadding: isTablet ? 32 : 16,
    }),
    [isTablet, isLandscape],
  );
}
