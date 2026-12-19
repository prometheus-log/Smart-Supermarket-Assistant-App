
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Smart Supermarket
      </Text>

      <Text style={styles.subtitle}>
        Your smarter way to shop.
      </Text>

      <Text style={styles.message}>
        Welcome! Let's make shopping easier.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 8,
  },

  message: {
    fontSize: 15,
    color: '#334155',
    marginTop: 24,
  },
});
