import { DarkTheme, DefaultTheme, ThemeProvider as ExpoThemeProvider, Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { CustomThemeProvider, useCustomTheme } from '../core/theme/ThemeContext';

SplashScreen.preventAutoHideAsync();

function RootLayout() {
  const { isDark } = useCustomTheme();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <ExpoThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <Slot />
    </ExpoThemeProvider>
  );
}

export default function TabLayout() {
  return (
    <CustomThemeProvider>
      <RootLayout />
    </CustomThemeProvider>
  );
}
