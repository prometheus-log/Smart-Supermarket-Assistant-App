import { Stack } from 'expo-router';
import { ShoppingProvider } from '../context/ShoppingContext';
import { ThemeProvider } from '../context/ThemeContext';
import { LanguageProvider } from '../context/LanguageContext';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ShoppingProvider>
          <Stack screenOptions={{ headerTintColor: '#0F172A' }}>
            <Stack.Screen
              name="(tabs)"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="product/[id]"
              options={{ title: 'Product Details' }}
            />
          </Stack>
        </ShoppingProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}