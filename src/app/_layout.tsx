import '@expo-google-fonts/inter/400Regular';
import '@expo-google-fonts/inter/500Medium';
import '@expo-google-fonts/inter/600SemiBold';
import '@expo-google-fonts/manrope/400Regular';
import '@expo-google-fonts/manrope/600SemiBold';
import '@expo-google-fonts/manrope/700Bold';
import '@expo-google-fonts/manrope/800ExtraBold';
import { Stack } from 'expo-router';
import { DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { AuthSessionProvider, useAuthSession } from '@/features/auth/session/auth-session';

import '../global.css';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Manrope_400Regular: require('@expo-google-fonts/manrope/400Regular/Manrope_400Regular.ttf'),
    Manrope_600SemiBold: require('@expo-google-fonts/manrope/600SemiBold/Manrope_600SemiBold.ttf'),
    Manrope_700Bold: require('@expo-google-fonts/manrope/700Bold/Manrope_700Bold.ttf'),
    Manrope_800ExtraBold: require('@expo-google-fonts/manrope/800ExtraBold/Manrope_800ExtraBold.ttf'),
    Inter_400Regular: require('@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf'),
    Inter_500Medium: require('@expo-google-fonts/inter/500Medium/Inter_500Medium.ttf'),
    Inter_600SemiBold: require('@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider value={DefaultTheme}>
      <AuthSessionProvider>
        <RootNavigator />
      </AuthSessionProvider>
    </ThemeProvider>
  );
}

/**
 * Root route guard resmi Expo Router. Splash (`index`) selalu tersedia;
 * auth hanya tersedia saat unauthenticated/loading; seluruh domain route
 * berada di guard authenticated sehingga deep link tidak pernah merender
 * konten privat sebelum sesi final.
 */
function RootNavigator() {
  const { status } = useAuthSession();
  const authenticated = status === 'authenticated';

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Protected guard={!authenticated}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={authenticated}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="chat" />
        <Stack.Screen name="dosen" />
        <Stack.Screen name="logbook" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="project" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="submission" />
      </Stack.Protected>
    </Stack>
  );
}
