/**
 * Design tokens extracted from the Figma design.
 * These values are used both in Tailwind config and as JS constants.
 */

export const COLORS = {
  primary: {
    DEFAULT: '#53B175',
    light: '#A8D5BA',
    dark: '#3E8E5E',
    50: '#EDF7F0',
    100: '#D4EDDA',
    200: '#A8D5BA',
    300: '#7CBD99',
    400: '#53B175',
    500: '#3E8E5E',
    600: '#2D6B46',
    700: '#1F4D33',
    800: '#132F20',
    900: '#0A1A12',
  },
  secondary: {
    DEFAULT: '#F2994A',
    light: '#F8C891',
    dark: '#D97C2E',
  },
  background: {
    DEFAULT: '#FFFFFF',
    secondary: '#F2F3F2',
    dark: '#1A1A2E',
  },
  surface: {
    DEFAULT: '#FFFFFF',
    elevated: '#F8F8F8',
  },
  text: {
    primary: '#181725',
    secondary: '#7C7C7C',
    tertiary: '#B1B1B1',
    inverse: '#FFFFFF',
  },
  border: {
    DEFAULT: '#E2E2E2',
    light: '#F0F0F0',
  },
  error: '#EB5757',
  success: '#27AE60',
  warning: '#F2994A',
  info: '#2F80ED',

  /** Category card colors from Figma */
  categoryColors: {
    fruits: { bg: '#E8F5E3', border: '#53B175' },
    vegetables: { bg: '#FFF6E3', border: '#F8A44C' },
    dairy: { bg: '#FDE8E4', border: '#F7A593' },
    bakery: { bg: '#F3EFFA', border: '#D3B0E0' },
    beverages: { bg: '#FEF1E4', border: '#F7A593' },
    meat: { bg: '#FDE8E4', border: '#EB5757' },
    snacks: { bg: '#E8F5E3', border: '#53B175' },
    frozen: { bg: '#E3F4F7', border: '#56CCF2' },
    pantry: { bg: '#F3EFFA', border: '#B3A0D4' },
    personalCare: { bg: '#FFF6E3', border: '#F2C94C' },
    household: { bg: '#E3F4F7', border: '#2D9CDB' },
    baby: { bg: '#FDE8E4', border: '#F7A593' },
  },
} as const;

export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',
} as const;

export const BORDER_RADIUS = {
  sm: '8px',
  md: '12px',
  lg: '18px',
  xl: '24px',
  full: '9999px',
} as const;

export const FONT_SIZES = {
  xs: '12px',
  sm: '14px',
  base: '16px',
  lg: '18px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '26px',
  '4xl': '32px',
  '5xl': '48px',
} as const;

export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const APP_CONFIG = {
  name: 'FreshKart',
  tagline: 'Fresh groceries delivered to your door',
  deliveryFee: 3.99,
  freeDeliveryThreshold: 50,
  maxCartQuantity: 10,
  currency: '$',
  apiDelay: { min: 300, max: 800 },
} as const;
