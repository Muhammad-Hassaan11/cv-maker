import { useColorScheme } from 'react-native';
import { dark, light } from './tokens';

// Colours follow the light or dark setting of the device.
export function useTheme() {
  const isDark = useColorScheme() === 'dark';
  return { colors: isDark ? dark : light, isDark };
}
