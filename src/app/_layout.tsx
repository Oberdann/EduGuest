import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { startMockServer } from '../mocks/server';
import { colors } from '../themes/theme'

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    startMockServer();
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.bgPrimary,
        },
        headerTintColor: colors.textPrimary,
        headerTitle: '',
        headerBackTitle: '',
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}