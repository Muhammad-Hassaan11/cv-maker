export const fonts = {
  display: 'PlusJakartaSans_700Bold',
  regular: 'DMSans_400Regular',
  medium: 'DMSans_500Medium',
  semibold: 'DMSans_600SemiBold',
};

export const light = {
  background: '#FAFAF4', surface: '#FDFDF9', ink: '#091C30', secondary: '#52677A',
  border: '#D8E1E1', mint: '#DCF3E2', accent: '#103747', onAccent: '#E1F8E7',
  muted: '#EFF2ED', success: '#08705A', danger: '#BB272E', dangerSurface: '#FCECE8',
  focus: '#237760', warningMuted: '#FFE1A3', warningLabel: '#49320C',
};
export type Palette = typeof light;
export const dark: Palette = {
  background: '#0E1D25', surface: '#152833', ink: '#F1F5EA', secondary: '#B4C5CE',
  border: '#344B55', mint: '#264D40', accent: '#B6EACB', onAccent: '#102E29',
  muted: '#20343D', success: '#A3E2C2', danger: '#FFB2AF', dangerSurface: '#422C33',
  focus: '#B6EACB', warningMuted: '#4A3A1F', warningLabel: '#F3DCA6',
};

export const layout = { inset: 22, radius: 14, maxWidth: 540 };
// Applied to every text size, on top of the system font size.
export const textScale = 0.875;
