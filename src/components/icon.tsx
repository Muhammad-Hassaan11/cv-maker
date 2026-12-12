import { Platform } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '@/theme/use-theme';

const decorative = Platform.OS === 'web' ? { 'aria-hidden': true as const } : { accessible: false };
const paths = {
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7h.01',
  down: 'M5 9l7 7 7-7',
  download: 'M12 3v13m-5-5 5 5 5-5M4 19v2h16v-2',
  back: 'M15 4l-8 8 8 8',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM3 22v-3a9 9 0 0 1 18 0v3H3z',
  bell: 'M5 10a7 7 0 0 1 14 0c0 6 3 6 3 8H2c0-2 3-2 3-8zm4 11h6',
  trash: 'M3 6h18M9 6V2h6v4M6 6l1 16h10l1-16M10 10v8M14 10v8',
  shield: 'M12 2l9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6l9-4zm-5 9l3 3 7-7',
  check: 'M4 12l5 5L20 5',
  close: 'M5 5l14 14M19 5L5 19',
};
export type IconName = keyof typeof paths;

export function Icon({ name, size = 24, color }: { name: IconName; size?: number; color?: string }) {
  const { colors } = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color ?? colors.ink} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" {...decorative}>
      <Path d={paths[name]} />
    </Svg>
  );
}
