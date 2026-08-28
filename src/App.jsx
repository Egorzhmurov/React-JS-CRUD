import { useEffect, useState } from 'react'
import './index.css'

const API_URL = '/api/products'
const demoProducts = [
  { id: 'demo-1', name: 'Banana', quantity: 112, price: 10, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80' },
  { id: 'demo-2', name: 'Apple', quantity: 0, price: 20, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80' },
  { id: 'demo-3', name: 'Orange', quantity: 10, price: 1, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80' },
  { id: 'demo-4', name: 'Milk', quantity: 2, price: 2, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80' },
  { id: 'demo-5', name: 'Hot Dog', quantity: 2, price: 2, image: 'https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=700&q=80' },
]
const emptyForm = { name: '', quantity: '', price: '', image: '' }

function normalizeProduct(product) {
  return { id: product.id || product._id, name: product.name || product.title || '', quantity: Number(product.quantity ?? product.stock) || 0, price: Number(product.price) || 0, image: product.image || product.imageUrl || '' }
}

function App() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [apiAvailable, setApiAvailable] = useState(true)

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) throw new Error('Request failed')
        const data = await response.json()
        const items = Array.isArray(data) ? data : data.products || data.value || []
        setProducts(items.map(normalizeProduct))
      } catch {
        setProducts(demoProducts)
        setApiAvailable(false)
        setMessage('API недоступен: открыт локальный режим')
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [])

  function openCreate() {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  function openEdit(product) {
    setEditingId(product.id)
    setForm({ name: product.name, quantity: String(product.quantity), price: String(product.price), image: product.image })
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  function updateForm(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function saveProduct(event) {
    event.preventDefault()
    const payload = { name: form.name.trim(), quantity: Number(form.quantity) || 0, price: Number(form.price) || 0, image: form.image.trim() }
    if (!payload.name) return
    try {
      let saved = { ...payload, id: editingId || `local-${Date.now()}` }
      if (apiAvailable) {
        const response = await fetch(editingId ? `${API_URL}/${editingId}` : API_URL, { method: editingId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        if (!response.ok) throw new Error('Request failed')
        saved = normalizeProduct(await response.json())
      }
      setProducts((current) => editingId ? current.map((product) => product.id === editingId ? saved : product) : [saved, ...current])
      setMessage(editingId ? 'Товар обновлён' : 'Товар добавлен')
      closeModal()
    } catch {
      setApiAvailable(false)
      setProducts((current) => editingId ? current.map((product) => product.id === editingId ? { ...payload, id: editingId } : product) : [{ ...payload, id: `local-${Date.now()}` }, ...current])
      setMessage('Изменения сохранены локально')
      closeModal()
    }
  }

  async function removeProduct(id) {
    if (!window.confirm('Удалить этот товар?')) return
    try {
      if (apiAvailable) {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        if (!response.ok) throw new Error('Request failed')
      }
      setProducts((current) => current.filter((product) => product.id !== id))
      setMessage('Товар удалён')
    } catch {
      setApiAvailable(false)
      setProducts((current) => current.filter((product) => product.id !== id))
      setMessage('Товар удалён локально')
    }
  }

  return (
    <div className="page">
      <header className="navbar"><div className="nav-inner"><a href="/" className="logo"><span className="logo-symbol">S</span> React CRUD</a></div></header>
      <main className="content"><div className="toolbar"><h1>Products</h1><button className="create-button" type="button" onClick={openCreate}>+ Create a Product</button></div>{message && <p className="message">{message}</p>}{loading ? <p className="state">Loading products...</p> : <section className="product-grid">{products.map((product) => <article className="product-card" key={product.id}><div className={`product-image ${product.name.toLowerCase() === 'milk' ? 'milk-image' : ''}`}>{product.image ? <img src={product.image} alt={product.name} onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling.style.display = 'grid' }} /> : null}<span style={{ display: product.image ? 'none' : 'grid' }}>{product.name.charAt(0)}</span></div><div className="card-body"><h2>{product.name}</h2><p>Quantity: {product.quantity}</p><p>Price ${product.price}</p><div className="card-actions"><button type="button" onClick={() => openEdit(product)}>Edit</button><button type="button" onClick={() => removeProduct(product.id)}>Delete</button></div></div></article>)}</section>}</main>
      {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && closeModal()}><form className="modal" onSubmit={saveProduct}><button className="close" type="button" onClick={closeModal} aria-label="Close">x</button><h2>{editingId ? 'Edit Product' : 'Create a Product'}</h2><label>Name<input name="name" value={form.name} onChange={updateForm} placeholder="Product name" required /></label><label>Quantity<input name="quantity" type="number" min="0" value={form.quantity} onChange={updateForm} placeholder="0" /></label><label>Price<input name="price" type="number" min="0" step="0.01" value={form.price} onChange={updateForm} placeholder="0" /></label><label>Image URL<input name="image" value={form.image} onChange={updateForm} placeholder="https://..." /></label><button className="save-button" type="submit">{editingId ? 'Save changes' : 'Create product'}</button></form></div>}
    </div>
  )
}

export default App
