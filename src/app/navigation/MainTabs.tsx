import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '@/features/home/HomeScreen';
import { TransactionsScreen } from '@/features/transactions/TransactionsScreen';
import { StatsScreen } from '@/features/stats/StatsScreen';
import { SettingsScreen } from '@/features/settings/SettingsScreen';
import { useTheme } from '@/shared/hooks/useTheme';
import { useStrings } from '@/shared/hooks/useStrings';
import type { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

const TAB_ICONS: Record<string, string> = {
  Home: '🏠',
  Transactions: '📋',
  Stats: '📊',
  Settings: '⚙️',
};

function TabIcon({ name, size }: { name: string; size: number }) {
  return <Text style={[styles.icon, { fontSize: size, lineHeight: size + 2 }]}>{TAB_ICONS[name] ?? '•'}</Text>;
}

export function MainTabs() {
  const { colors } = useTheme();
  const t = useStrings();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarIcon: ({ size }) => <TabIcon name={route.name} size={size} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: t.tabs.home }} />
      <Tab.Screen
        name="Transactions"
        component={TransactionsScreen}
        options={{ title: t.tabs.transactions }}
      />
      <Tab.Screen name="Stats" component={StatsScreen} options={{ title: t.tabs.stats }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: t.tabs.settings }} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  icon: {
    textAlign: 'center',
    width: 28,
    height: 28,
  },
});
