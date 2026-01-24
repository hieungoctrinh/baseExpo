import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../config/i18n';
import '../global.css';

import { useEffect } from 'react';
import { LogLevel, OneSignal } from 'react-native-onesignal';
import { ONESIGNAL_APP_ID } from '../constants/auth';
import { AppProviders } from '../providers';
import { useNotificationStore } from '../store/notification';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { setPendingUrl, showNotificationToast } = useNotificationStore();

  useEffect(() => {
    // Enable verbose logging for debugging (remove in production)
    OneSignal.Debug.setLogLevel(LogLevel.Verbose);
    // Initialize with your OneSignal App ID
    OneSignal.initialize(ONESIGNAL_APP_ID);
    // Use this method to prompt for push notifications.
    // We recommend removing this method after testing and instead use In-App Messages to prompt for notification permission.
    OneSignal.Notifications.requestPermission(false);

    // Track if we've already handled a notification to prevent duplicates
    let isHandlingNotification = false;

    const handleNotificationClick = (event: any) => {
      if (isHandlingNotification) {
        console.log('⚠️ Notification click already being handled, skipping...');
        return;
      }

      isHandlingNotification = true;
      const data = event.notification.additionalData;

      console.log('Notification clicked with data:', data);

      if (data?.url) {
        setPendingUrl(data.url);

        // Reset flag after navigation
        setTimeout(() => {
          isHandlingNotification = false;
        }, 1000);
      } else {
        isHandlingNotification = false;
      }
    };

    OneSignal.Notifications.addEventListener('click', handleNotificationClick);

    // Cleanup function
    return () => {
      OneSignal.Notifications.removeEventListener(
        'click',
        handleNotificationClick
      );
    };
  }, [setPendingUrl, showNotificationToast]);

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
