import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { startMockServer } from '../mocks/server';
import { colors } from '../themes/theme';

export default function RootLayout() {
  useEffect(() => {
    startMockServer();
  }, []);

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.bgPrimary,
        },
        headerTintColor: colors.textPrimary,
        headerTitle: '',
        headerBackTitle: '',
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
