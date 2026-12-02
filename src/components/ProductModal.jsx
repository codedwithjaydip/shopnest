import { useEffect } from "react";
import { CloseIcon, StarIcon } from "./Icons.jsx";
import ProductVisual from "./ProductVisual.jsx";
import { formatPrice } from "../utils/format.js";
import { CATEGORIES } from "../data/products.js";

export default function ProductModal({ product, onClose, onAdd }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const category = CATEGORIES.find((c) => c.id === product.category)?.label;

  return (
    <div className="overlay" onClick={onClose}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close details" autoFocus><CloseIcon /></button>
        <ProductVisual product={product} large />
        <div className="modal__info">
          <p className="eyebrow">{category}</p>
          <h2 id="modal-title">{product.name}</h2>
          <p className="rating"><StarIcon /> {product.rating} / 5</p>
          <p>{product.description}</p>
          <p className="price price--lg">{formatPrice(product.price)}</p>
          <button className="btn" onClick={() => { onAdd(product.id); onClose(); }}>Add to cart</button>
        </div>
      </section>
    </div>
  );
}
