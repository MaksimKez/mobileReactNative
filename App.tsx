import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from '@/app/store';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { RootNavigator } from '@/app/navigation/RootNavigator';
import { hydrateApp } from '@/features/transactions/transactionsThunks';
import { setHydrated } from '@/features/ui/uiSlice';
import { selectAppStatus } from '@/features/ui/uiSelectors';
import { fetchInitialNetworkStatus, startNetworkMonitoring } from '@/app/store/networkListener';
import { ErrorView, LoadingView } from '@/shared/components/ui';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';
import { OfflineBanner } from '@/shared/components/OfflineBanner';
import { ToastBanner } from '@/shared/components/ToastBanner';
import { useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';

function AppContent() {
  const dispatch = useAppDispatch();
  const t = useStrings();
  const { colorScheme } = useTheme();
  const { isHydrated, hydrateStatus, globalError } = useAppSelector(selectAppStatus);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    async function bootstrap() {
      await fetchInitialNetworkStatus(dispatch);
      unsubscribe = startNetworkMonitoring(dispatch);
      try {
        await dispatch(hydrateApp()).unwrap();
      } catch {
      } finally {
        dispatch(setHydrated(true));
      }
    }

    bootstrap();
    return () => unsubscribe?.();
  }, [dispatch]);

  if (!isHydrated || hydrateStatus === 'loading') {
    return <LoadingView message={t.common.loading} />;
  }

  if (hydrateStatus === 'failed') {
    return (
      <ErrorView
        message={globalError ?? t.common.error}
        retryLabel={t.common.retry}
        onRetry={() => dispatch(hydrateApp())}
      />
    );
  }

  return (
    <ErrorBoundary fallbackMessage={t.common.error} retryLabel={t.common.retry}>
      <View style={styles.root}>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <OfflineBanner />
        <View style={styles.content}>
          <RootNavigator />
        </View>
        <ToastBanner />
      </View>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1 },
});
