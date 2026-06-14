import React, { memo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type TextProps,
  type ViewProps,
  type ViewStyle,
  View,
} from 'react-native';
import { borderRadius, spacing, typography } from '@/shared/theme';
import { useTheme } from '@/shared/hooks/useTheme';

interface ScreenContainerProps extends ViewProps {
  maxWidth?: number;
  horizontalPadding?: number;
}

export const ScreenContainer = memo(function ScreenContainer({
  style,
  maxWidth,
  horizontalPadding = spacing.md,
  children,
  ...rest
}: ScreenContainerProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[styles.flex, { backgroundColor: colors.background }]}
      {...rest}
    >
      <View
        style={[
          styles.inner,
          {
            paddingHorizontal: horizontalPadding,
            maxWidth,
            alignSelf: maxWidth ? 'center' : undefined,
            width: maxWidth ? '100%' : undefined,
          },
          style,
        ]}
      >
        {children}
      </View>
    </View>
  );
});

interface ButtonProps extends Omit<PressableProps, 'style'> {
  title: string;
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const Button = memo(function Button({
  title,
  variant = 'primary',
  loading,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const { colors } = useTheme();

  const backgroundColor =
    variant === 'primary'
      ? colors.primary
      : variant === 'danger'
        ? colors.danger
        : colors.surface;

  const textColor = variant === 'secondary' ? colors.text : '#ffffff';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor, borderColor: colors.border, opacity: pressed ? 0.85 : 1 },
        disabled && styles.disabled,
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.buttonText, { color: textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
});

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export const Card = memo(function Card({ style, children, ...rest }: CardProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
});

export const AppText = memo(function AppText({
  style,
  variant = 'body',
  ...rest
}: TextProps & { variant?: keyof typeof typography }) {
  const { colors } = useTheme();
  return (
    <Text
      style={[typography[variant], { color: colors.text }, style]}
      {...rest}
    />
  );
});

export const LoadingView = memo(function LoadingView({ message }: { message: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.centered, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" color={colors.primary} />
      <AppText style={{ marginTop: spacing.md, color: colors.textSecondary }}>
        {message}
      </AppText>
    </View>
  );
});

export const ErrorView = memo(function ErrorView({
  message,
  onRetry,
  retryLabel,
}: {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
}) {
  const { colors } = useTheme();
  return (
    <View style={[styles.centered, { backgroundColor: colors.background }]}>
      <AppText style={{ color: colors.danger, textAlign: 'center' }}>{message}</AppText>
      {onRetry && retryLabel ? (
        <Button title={retryLabel} onPress={onRetry} style={{ marginTop: spacing.md }} />
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  flex: { flex: 1 },
  inner: { flex: 1 },
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonText: { ...typography.label, fontWeight: '600' },
  disabled: { opacity: 0.5 },
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: StyleSheet.hairlineWidth,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
});
