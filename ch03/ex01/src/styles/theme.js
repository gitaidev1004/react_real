import tokens from '../design-tokens.json';
const theme = {
  colors: {
    primary: tokens.color.primary,
    secondary: tokens.color.secondary,
    neutral: {
      900: tokens.color['neutral-900'],
      100: tokens.color['neutral-100'],
      700: tokens.color['neutral-700']
    },
    accent: tokens.color.accent,
    bg: tokens.color['neutral-100']
  },
  spacing: tokens.spacing,
  radius: tokens.radius,
  elevation: tokens.elevation,
  fonts: {
    body: tokens.font.family,
    sizes: tokens.font.scale
  }
};
export default theme;
