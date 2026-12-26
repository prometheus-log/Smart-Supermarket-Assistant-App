const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || `Request failed (${res.status})`);
  }

  return res.status === 204 ? null : res.json();
}

export const api = {
  getProducts: (query = '') =>
    request(`/products${query ? `?q=${encodeURIComponent(query)}` : ''}`),
  getProductById: (id) => request(`/products/${id}`),
  getShoppingList: () => request('/shopping-list'),
  addShoppingItem: (item) =>
    request('/shopping-list', {
      method: 'POST',
      body: JSON.stringify(item),
    }),
  updateShoppingItem: (id, updates) =>
    request(`/shopping-list/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    }),
  deleteShoppingItem: (id) =>
    request(`/shopping-list/${id}`, {
      method: 'DELETE',
    }),
};