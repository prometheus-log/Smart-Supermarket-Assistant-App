
import { View, StyleSheet } from 'react-native';
import { Slot } from 'expo-router';
import NavigationMenu from '../../components/NavigationMenu';
import { useTheme } from '../../context/ThemeContext';

export default function TabLayout() {
  const { appearance, setAppearance, isDark, colors } = useTheme();
  return (
    <View style={styles.container}>
      <NavigationMenu />
      <View style={styles.content}>
        <Slot />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
});
