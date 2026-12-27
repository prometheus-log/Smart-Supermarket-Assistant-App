import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { api } from '../services/api';

const ShoppingContext = createContext(null);

export function ShoppingProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState(null);

  const [shoppingList, setShoppingList] = useState([]);
  const [listLoading, setListLoading] = useState(false);
  const shoppingListRef = useRef(shoppingList);
  shoppingListRef.current = shoppingList;

  const fetchProducts = useCallback(async (query = '') => {
    setProductsLoading(true);
    setProductsError(null);
    try {
      const data = await api.getProducts(query);
      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (err) {
      setProductsError(err.message || 'Could not load products.');
    } finally {
      setProductsLoading(false);
    }
  }, []);

  const fetchShoppingList = useCallback(async () => {
    setListLoading(true);
    try {
      const data = await api.getShoppingList();
      setShoppingList(Array.isArray(data) ? data : data.items || []);
    } catch {
      // Keep current list on transient offline errors
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchShoppingList();
  }, [fetchProducts, fetchShoppingList]);

  const addToList = useCallback(async ({ label, productId = null, price = null }) => {
    const tempId = `temp-${Date.now()}`;
    const optimistic = { id: tempId, label, productId, price, checked: false };
    setShoppingList((prev) => [optimistic, ...prev]);

    try {
      const saved = await api.addShoppingItem({ label, productId, price, checked: false });
      setShoppingList((prev) =>
        prev.map((item) => (item.id === tempId ? saved || optimistic : item))
      );
    } catch {
      // Leave optimistic item in state or roll back if strict sync is required
    }
  }, []);

const toggleItem = useCallback(async (id) => {
  const target = shoppingListRef.current.find(
    (item) => String(item.id) === String(id)
  );

  if (!target) return;

  const nextChecked = !target.checked;

  // Update the UI immediately
  setShoppingList((prev) =>
    prev.map((item) =>
      String(item.id) === String(id)
        ? { ...item, checked: nextChecked }
        : item
    )
  );

  // Backend synchronization must not undo the UI update
  try {
    await api.updateShoppingItem(id, { checked: nextChecked });
  } catch {
    // Keep the local change even if the backend is unavailable
  }
}, []);

const removeItem = useCallback(async (id) => {
  // Remove immediately from the local shopping list
  setShoppingList((prev) =>
    prev.filter((item) => String(item.id) !== String(id))
  );

  // Backend synchronization must not restore the removed item
  try {
    await api.deleteShoppingItem(id);
  } catch {
    // Keep the item removed locally
  }
}, []);

  return (
    <ShoppingContext.Provider
      value={{
        products,
        productsLoading,
        productsError,
        fetchProducts,
        shoppingList,
        listLoading,
        fetchShoppingList,
        addToList,
        toggleItem,
        removeItem,
      }}
    >
      {children}
    </ShoppingContext.Provider>
  );
}

export function useShopping() {
  const ctx = useContext(ShoppingContext);
  if (!ctx) {
    throw new Error('useShopping must be used inside a ShoppingProvider');
  }
  return ctx;
}