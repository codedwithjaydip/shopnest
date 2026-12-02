import { CATEGORIES } from "../data/products.js";
import SafeImage from "./SafeImage.jsx";

export default function Categories({ active, onSelect }) {
  return (
    <section id="categories" className="container section" aria-labelledby="cat-title">
      <h2 id="cat-title">Shop by category</h2>
      <ul className="categories">
        {CATEGORIES.map((c) => (
          <li key={c.id}>
            <button className={`cat-card${active === c.id ? " cat-card--active" : ""}`} aria-pressed={active === c.id} onClick={() => onSelect(c.id)}>
              <SafeImage className="cat-card__img" src={c.image} alt="" width={320} height={200} />
              <span className="cat-card__label">{c.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
