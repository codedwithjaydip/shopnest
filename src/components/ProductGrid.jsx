import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, onView, onAdd }) {
  return (
    <section id="products" className="container section" aria-labelledby="products-title">
      <h2 id="products-title">Products <small>({products.length})</small></h2>
      {products.length === 0 ? (
        <p className="empty" role="status">No products match your search.</p>
      ) : (
        <div className="grid">
          {products.map((p) => <ProductCard key={p.id} product={p} onView={onView} onAdd={onAdd} />)}
        </div>
      )}
    </section>
  );
}
