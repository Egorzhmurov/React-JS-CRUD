import { useState } from 'react'
import './index.css'
import { Navbar } from './components/Navbar'
import { ProductGrid } from './components/ProductGrid'
import { ProductModal } from './components/ProductModal'
import { useProducts } from './hooks/useProducts'

function App() {
  const { products, form, editingId, loading, message, startCreate, startEdit, closeForm, updateForm, saveProduct, removeProduct } = useProducts()
  const [modalOpen, setModalOpen] = useState(false)

  function openCreate() {
    startCreate()
    setModalOpen(true)
  }

  function openEdit(product) {
    startEdit(product)
    setModalOpen(true)
  }

  function closeModal() {
    closeForm()
    setModalOpen(false)
  }

  return <div className="page"><Navbar /><main className="content"><div className="toolbar"><h1>Products</h1><button className="create-button" type="button" onClick={openCreate}>+ Create a Product</button></div>{message && <p className="message">{message}</p>}{loading ? <p className="state">Loading products...</p> : <ProductGrid products={products} onEdit={openEdit} onDelete={removeProduct} />}</main>{modalOpen && <ProductModal form={form} editingId={editingId} onChange={updateForm} onSubmit={saveProduct} onClose={closeModal} />}</div>
}

export default App
