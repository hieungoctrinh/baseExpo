import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../config/i18n';
import '../global.css';

import { useEffect } from 'react';
import { LogLevel, OneSignal } from 'react-native-onesignal';
import { AppProviders } from '../providers';

export default function RootLayout() {
  useEffect(() => {
    // Enable verbose logging for debugging (remove in production)
    OneSignal.Debug.setLogLevel(LogLevel.Verbose);
    // Initialize with your OneSignal App ID
    OneSignal.initialize('fc0768d5-939d-4366-86fe-d1299f1d81bd');
    // Use this method to prompt for push notifications.
    // We recommend removing this method after testing and instead use In-App Messages to prompt for notification permission.
    OneSignal.Notifications.requestPermission(false);
  }, []);

  return (
    <AppProviders>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      ></Stack>
      <StatusBar style="auto" />
    </AppProviders>
  );
}
