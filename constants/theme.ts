import { Platform } from 'react-native';

const travelBlue = '#0ea5e9';
const travelBlueDark = '#0284c7';

export const Colors = {
  light: {
    primary: travelBlue,
    background: '#ffffff',
    surface: '#f8fafc',
    surfaceSecondary: '#f1f5f9',
    text: '#0f172a',
    textSecondary: '#64748b',
    textMuted: '#94a3b8',
    border: '#f1f5f9',
    tint: travelBlue,
    icon: '#64748b',
    tabIconDefault: '#94a3b8',
    tabIconSelected: travelBlue,
    danger: '#ef4444',
    success: '#10b981',
  },
  dark: {
    primary: travelBlue,
    background: '#020617',
    surface: '#0f172a',
    surfaceSecondary: '#1e293b',
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    textMuted: '#64748b',
    border: '#1e293b',
    tint: '#38bdf8',
    icon: '#94a3b8',
    tabIconDefault: '#64748b',
    tabIconSelected: '#f8fafc',
    danger: '#f87171',
    success: '#34d399',
  },
};

// React Navigation Themes
import { DarkTheme as NavDarkTheme, DefaultTheme as NavDefaultTheme, Theme } from '@react-navigation/native';

export const AppLightTheme: Theme = {
  ...NavDefaultTheme,
  colors: {
    ...NavDefaultTheme.colors,
    primary: Colors.light.primary,
    background: Colors.light.background,
    card: Colors.light.surface,
    text: Colors.light.text,
    border: Colors.light.border,
    notification: Colors.light.danger,
  },
};

export const AppDarkTheme: Theme = {
  ...NavDarkTheme,
  colors: {
    ...NavDarkTheme.colors,
    primary: Colors.dark.primary,
    background: Colors.dark.background,
    card: Colors.dark.surface,
    text: Colors.dark.text,
    border: Colors.dark.border,
    notification: Colors.dark.danger,
  },
};

export const Fonts = Platform.select({
  ios: { sans: 'System' },
  android: { sans: 'sans-serif' },
  default: { sans: 'System' },
});
