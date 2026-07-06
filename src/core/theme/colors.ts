import { useCustomTheme } from './ThemeContext';

export const lightColors = {
  primary: '#2B83F6', // Blue button color
  primaryDark: '#1a5ebd',
  background: '#F9FAFB', // Light gray background
  card: '#FFFFFF', // White for inputs and cards
  text: '#111827', // Almost black
  textSecondary: '#6B7280', // Gray text
  error: '#EF4444',
  errorBackground: '#FEF2F2',
  border: '#E5E7EB',
  success: '#10B981',
  ticketBackground: '#E0F2FE', // Light blue ticket
  ticketText: '#0284C7',
  ticketDivider: 'rgba(2, 132, 199, 0.2)',
  inputBackground: '#F3F4F6', // slightly gray input
};

export const darkColors = {
  primary: '#2B83F6',
  primaryDark: '#60A5FA',
  background: '#1A1A1A', // Dark gray background
  card: '#262626', // Darker inputs
  text: '#F9FAFB', // Off-white
  textSecondary: '#A3A3A3', // Lighter gray text
  error: '#EF4444',
  errorBackground: '#450a0a',
  border: '#404040',
  success: '#22c55e',
  ticketBackground: '#0F2A4A', // Dark blue ticket
  ticketText: '#7DD3FC',
  ticketDivider: 'rgba(255, 255, 255, 0.15)',
  inputBackground: '#262626',
};

export const useThemeColors = () => {
  const { isDark } = useCustomTheme();
  return isDark ? darkColors : lightColors;
};
