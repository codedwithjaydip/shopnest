import { StarIcon } from "./Icons.jsx";
import { CATEGORIES } from "../data/products.js";
import ProductVisual from "./ProductVisual.jsx";
import { formatPrice } from "../utils/format.js";

export default function ProductCard({ product, onView, onAdd }) {
  return (
    <article className="card">
      <button className="card__media" onClick={() => onView(product)} aria-label={`View details of ${product.name}`}>
        <ProductVisual product={product} />
      </button>
      <div className="card__body">
        <p className="tag">{CATEGORIES.find((c) => c.id === product.category)?.label}</p>
        <h3>{product.name}</h3>
        <p className="rating" aria-label={`Rated ${product.rating} out of 5`}><StarIcon /> {product.rating}</p>
        <p className="price">{formatPrice(product.price)}</p>
        <div className="card__actions">
          <button className="btn btn--ghost" onClick={() => onView(product)}>Details</button>
          <button className="btn" onClick={() => onAdd(product.id)}>Add to cart</button>
        </div>
      </div>
    </article>
  );
}
