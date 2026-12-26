import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { api } from '../../services/api';
import { useShopping } from '../../context/ShoppingContext';

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { products, addToList } = useShopping();

  const cached = products.find((p) => String(p.id) === String(id)) || null;
  const [product, setProduct] = useState(cached);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!cached) setLoading(true);
      setError(null);
      try {
        const data = await api.getProductById(id);
        if (active && data) setProduct(data);
      } catch (err) {
        if (active && !cached) setError(err.message || 'Could not load product details.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id, cached]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0F766E" />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error || 'Product not found.'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>
          {product.category || 'PRODUCT'} • #{product.id}
        </Text>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>
          {typeof product.price === 'number' ? `$${product.price.toFixed(2)}` : product.price}
        </Text>
        <Text style={styles.body}>
          {product.description || 'Freshly stocked in your selected branch.'}
        </Text>
        <Text style={styles.meta}>
          {product.aisle ? `Location: ${product.aisle}` : 'In Stock'}
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => {
            addToList({
              label: product.name,
              productId: product.id,
              price: product.price,
            });
            router.push('/(tabs)/shopping-list');
          }}
        >
          <Text style={styles.buttonText}>Add to Shopping List</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center', padding: 24 },
  error: { color: '#DC2626', fontSize: 15, textAlign: 'center' },
  container: { flex: 1, backgroundColor: '#F8FAFC', padding: 20, justifyContent: 'center' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  badge: { fontSize: 12, fontWeight: '700', color: '#0F766E' },
  title: { fontSize: 24, fontWeight: '800', color: '#0F172A' },
  price: { fontSize: 20, fontWeight: '700', color: '#0F766E' },
  body: { fontSize: 15, color: '#475569', lineHeight: 22 },
  meta: { fontSize: 13, color: '#64748B' },
  button: {
    backgroundColor: '#0F766E',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});