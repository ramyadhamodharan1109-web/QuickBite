const API = 'http://localhost:8080/api'
async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  })
  if (!res.ok) {
    const message = await res.text()
    throw new Error(message || `Request failed (${res.status})`)
  }
  if (res.status === 204) return null
  return res.json()
}
export const api = {
  products: () => request('/products'),
  register: data => request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: data => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  orders: userId => request(`/orders/user/${userId}`),
  placeOrder: data => request('/orders', { method: 'POST', body: JSON.stringify(data) }),
  wishlist: userId => request(`/wishlist/${userId}`),
  addWish: (userId, productId) => request(`/wishlist/${userId}/${productId}`, { method: 'POST' }),
  removeWish: (userId, productId) => request(`/wishlist/${userId}/${productId}`, { method: 'DELETE' }),
  addProduct: data => request('/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) => request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: id => request(`/products/${id}`, { method: 'DELETE' })
}
