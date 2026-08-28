import { ProductCard } from './ProductCard'

export function ProductGrid({ products, onEdit, onDelete }) {
  return <section className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} onEdit={onEdit} onDelete={onDelete} />)}</section>
}