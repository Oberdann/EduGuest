import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { startMockServer } from '../mocks/server';

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    startMockServer();
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}