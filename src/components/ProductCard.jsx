export function ProductCard({ product, onEdit, onDelete }) {
  function handleImageError(event) {
    event.currentTarget.style.display = 'none'
    event.currentTarget.nextElementSibling.style.display = 'grid'
  }

  return <article className="product-card"><div className={`product-image ${product.name.toLowerCase() === 'milk' ? 'milk-image' : ''}`}>{product.image ? <img src={product.image} alt={product.name} onError={handleImageError} /> : null}<span style={{ display: product.image ? 'none' : 'grid' }}>{product.name.charAt(0)}</span></div><div className="card-body"><h2>{product.name}</h2><p>Quantity: {product.quantity}</p><p>Price ${product.price}</p><div className="card-actions"><button type="button" onClick={() => onEdit(product)}>Edit</button><button type="button" onClick={() => onDelete(product.id)}>Delete</button></div></div></article>
}