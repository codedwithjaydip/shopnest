import { useEffect } from "react";
import SafeImage from "./SafeImage.jsx";
import { CloseIcon } from "./Icons.jsx";
import { formatPrice } from "../utils/format.js";

export default function CartDrawer({ open, items, subtotal, onClose, onChangeQty, onRemove, onClear }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  const shipping = subtotal > 0 && subtotal < 999 ? 99 : 0;

  return (
    <div className="overlay overlay--right" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(e) => e.stopPropagation()}>
        <header className="drawer__head">
          <h2 id="cart-title">Your cart</h2>
          <button className="close" onClick={onClose} aria-label="Close cart" autoFocus><CloseIcon /></button>
        </header>

        {items.length === 0 ? (
          <p className="empty" role="status">Your cart is empty.</p>
        ) : (
          <ul className="cart-list">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="cart-item">
                <SafeImage className="cart-item__img" src={product.image} alt={product.name} width={56} height={56} />
                <div className="cart-item__info">
                  <strong>{product.name}</strong>
                  <span>{formatPrice(product.price)}</span>
                  <div className="qty" role="group" aria-label={`Quantity of ${product.name}`}>
                    <button onClick={() => onChangeQty(product.id, qty - 1)} aria-label="Decrease quantity">−</button>
                    <output aria-live="polite">{qty}</output>
                    <button onClick={() => onChangeQty(product.id, qty + 1)} aria-label="Increase quantity">+</button>
                  </div>
                </div>
                <div className="cart-item__side">
                  <strong>{formatPrice(product.price * qty)}</strong>
                  <button className="link" onClick={() => onRemove(product.id)} aria-label={`Remove ${product.name}`}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <footer className="summary">
            <dl>
              <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
              <div><dt>Shipping</dt><dd>{shipping ? formatPrice(shipping) : "Free"}</dd></div>
              <div className="total"><dt>Total</dt><dd>{formatPrice(subtotal + shipping)}</dd></div>
            </dl>
            <button className="btn btn--block" onClick={() => { alert("Demo checkout – thanks for shopping!"); onClear(); onClose(); }}>Checkout</button>
            <button className="link" onClick={onClear}>Clear cart</button>
          </footer>
        )}
      </aside>
    </div>
  );
}
