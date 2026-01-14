import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../config/i18n'; // Import i18n configuration
import '../global.css';

import { AppProviders } from '../providers';

export default function RootLayout() {
  return (
    <AppProviders>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', title: 'Modal' }}
        />
        <Stack.Screen
          name="demo"
          options={{ title: 'Demo', headerShown: true }}
        />
      </Stack>
      <StatusBar style="auto" />
    </AppProviders>
  );
}
