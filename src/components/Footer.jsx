import { CATEGORIES } from "../data/products.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="logo logo--light">ShopNest</p>
          <p>Quality everyday essentials, chosen with care.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Shop</h2>
          <ul>
            {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
              <li key={c.id}><a href="#products">{c.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="footer__copy">© 2026 ShopNest. All rights reserved.</p>
    </footer>
  );
}
