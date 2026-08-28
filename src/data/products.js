export const API_URL = '/api/products'

export const demoProducts = [
  { id: 'demo-1', name: 'Banana', quantity: 112, price: 10, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80' },
  { id: 'demo-2', name: 'Apple', quantity: 0, price: 20, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80' },
  { id: 'demo-3', name: 'Melon', quantity: 10, price: 1, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80' },
  { id: 'demo-4', name: 'Milk', quantity: 2, price: 2, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80' },
  { id: 'demo-5', name: 'Hot Dog', quantity: 2, price: 2, image: 'https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=700&q=80' },
]

export const emptyForm = { name: '', quantity: '', price: '', image: '' }

export function normalizeProduct(product) {
  return { id: product.id || product._id, name: product.name || product.title || '', quantity: Number(product.quantity ?? product.stock) || 0, price: Number(product.price) || 0, image: product.image || product.imageUrl || '' }
}