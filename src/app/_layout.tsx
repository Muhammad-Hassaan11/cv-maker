import { useEffect } from 'react';
import { DMSans_400Regular } from '@expo-google-fonts/dm-sans/400Regular';
import { DMSans_500Medium } from '@expo-google-fonts/dm-sans/500Medium';
import { DMSans_600SemiBold } from '@expo-google-fonts/dm-sans/600SemiBold';
import { PlusJakartaSans_700Bold } from '@expo-google-fonts/plus-jakarta-sans/700Bold';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { clearSharedFiles } from '@/cv/export';
import { useTheme } from '@/theme/use-theme';

void SplashScreen.preventAutoHideAsync();
// PDFs shared in an earlier session are no longer needed.
clearSharedFiles();

export default function RootLayout() {
  const { colors, isDark } = useTheme();
  const [loaded, error] = useFonts({ PlusJakartaSans_700Bold, DMSans_400Regular, DMSans_500Medium, DMSans_600SemiBold });
  const ready = loaded || !!error;
  useEffect(() => {
    if (ready) void SplashScreen.hideAsync();
  }, [ready]);
  if (!ready) return null;
  const base = isDark ? DarkTheme : DefaultTheme;
  const theme = { ...base, colors: { ...base.colors, background: colors.background, card: colors.surface, text: colors.ink, border: colors.border, primary: colors.accent } };
  return (
    <SafeAreaProvider>
      <ThemeProvider value={theme}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: 'none' }} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
