import { useEffect, useState } from 'react'
import { API_URL, demoProducts, emptyForm, normalizeProduct } from '../data/products'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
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

  function startCreate() { setEditingId(null); setForm(emptyForm) }
  function startEdit(product) { setEditingId(product.id); setForm({ name: product.name, quantity: String(product.quantity), price: String(product.price), image: product.image }) }
  function closeForm() { setEditingId(null); setForm(emptyForm) }
  function updateForm(event) { const { name, value } = event.target; setForm((current) => ({ ...current, [name]: value })) }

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
      closeForm()
    } catch {
      setApiAvailable(false)
      setProducts((current) => editingId ? current.map((product) => product.id === editingId ? { ...payload, id: editingId } : product) : [{ ...payload, id: `local-${Date.now()}` }, ...current])
      setMessage('Изменения сохранены локально')
      closeForm()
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

  return { products, form, editingId, loading, message, startCreate, startEdit, closeForm, updateForm, saveProduct, removeProduct }
}