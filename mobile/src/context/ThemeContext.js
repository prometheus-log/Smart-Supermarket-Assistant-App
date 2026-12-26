
import React, { createContext, useContext, useState } from 'react';
import { useColorScheme } from 'react-native';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [appearance, setAppearance] = useState('Light');
  const systemScheme = useColorScheme();

  const isDark =
    appearance === 'Dark' ||
    (appearance === 'System' && systemScheme === 'dark');

  const colors = {
    background: isDark ? '#0F172A' : '#F8FAFC',
    surface: isDark ? '#1E293B' : '#FFFFFF',
    text: isDark ? '#F8FAFC' : '#0F172A',
    secondaryText: isDark ? '#CBD5E1' : '#64748B',
    border: isDark ? '#334155' : '#E2E8F0',
    primary: '#16A34A',
    card: isDark ? '#1E293B' : '#FFFFFF',
  };

  return (
    <ThemeContext.Provider
      value={{
        appearance,
        setAppearance,
        isDark,
        colors,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }

  return context;
}
