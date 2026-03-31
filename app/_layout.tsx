import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemeProvider } from '@react-navigation/native';
import { AppDarkTheme, AppLightTheme } from '@/constants/theme';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import SplashScreenAnimation from '@/components/common/SplashScreenAnimation';
import 'react-native-reanimated';

// 1. Tell the native splash screen to stay visible until we are ready
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);

  // Set a hard timer to hide the splash screen after exactly 2 seconds
  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setIsAnimationComplete(true);
    }, 2000);

    // Cleanup timer on unmount
    return () => clearTimeout(splashTimer);
  }, []);

  // 2. Hide the native splash screen to reveal our custom Lottie splash
  const onLayoutRootView = useCallback(async () => {
    // We hide the system splash screen because our Lottie view is now ready to play!
    await SplashScreen.hideAsync();
  }, []);

  // 3 & 4. Always render the app's Stack in the background so it preload routes perfectly.
  // We absolutely position the custom Lottie splash screen over it to hide the navigation load!
  return (
    <ThemeProvider value={colorScheme === 'dark' ? AppDarkTheme : AppLightTheme}>
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="index" options={{ animation: 'none' }} />
        <Stack.Screen name="(welcome)/onboarding" />
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(details)/destination/[id]" />
        <Stack.Screen name="modal" options={{ presentation: 'modal', headerShown: true, title: 'Settings' }} />
      </Stack>
      <StatusBar style="auto" />

      {!isAnimationComplete && (
        <View 
          style={[StyleSheet.absoluteFill, { zIndex: 9999, elevation: 9999 }]} 
          pointerEvents="none"
        >
          <SplashScreenAnimation onLayoutRootView={onLayoutRootView} />
        </View>
      )}
    </ThemeProvider>
  );
}

import { StyleSheet, View } from 'react-native';
