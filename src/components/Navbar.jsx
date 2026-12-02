import { CartIcon } from "./Icons.jsx";

export default function Navbar({ search, onSearch, cartCount, onOpenCart }) {
  return (
    <>
    <p className="announce">Free delivery on orders over ₹999 · Easy 7-day returns</p>
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="logo" aria-label="ShopNest home">ShopNest</a>
        <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="search" className="sr-only">Search products</label>
          <input id="search" type="search" placeholder="Search products…" value={search} onChange={(e) => onSearch(e.target.value)} />
        </form>
        <button className="cart-btn" onClick={onOpenCart} aria-label={`Open cart, ${cartCount} items`}>
          <CartIcon /> <span className="cart-btn__text">Cart</span> <span className="badge" aria-hidden="true">{cartCount}</span>
        </button>
      </div>
    </header>
    </>
  );
}
