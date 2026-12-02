import { useMemo, useState } from "react"
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Categories from "./components/Categories.jsx"
import ProductGrid from "./components/ProductGrid.jsx"
import ProductModal from "./components/ProductModal.jsx"
import Features from "./components/Features.jsx"
import Footer from "./components/Footer.jsx"
import CartDrawer from "./components/CartDrawer.jsx"
import useLocalStorage from "./hooks/useLocalStorage.js"
import { PRODUCTS } from "./data/products.js"

export default function App() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [selected, setSelected] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useLocalStorage("shopnest-cart", []) // [{ id, qty }]

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return PRODUCTS.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)),
    )
  }, [search, category])

  const items = useMemo(
    () =>
      cart
        .map(({ id, qty }) => ({
          product: PRODUCTS.find((p) => p.id === id),
          qty,
        }))
        .filter((i) => i.product),
    [cart],
  )
  const count = items.reduce((n, i) => n + i.qty, 0)
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0)

  const addToCart = (id) =>
    setCart((c) =>
      c.some((i) => i.id === id)
        ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { id, qty: 1 }],
    )
  const changeQty = (id, qty) =>
    setCart((c) =>
      qty < 1
        ? c.filter((i) => i.id !== id)
        : c.map((i) => (i.id === id ? { ...i, qty } : i)),
    )
  const removeItem = (id) => setCart((c) => c.filter((i) => i.id !== id))

  return (
    <>
      <span id="top" />
      <Navbar
        search={search}
        onSearch={setSearch}
        cartCount={count}
        onOpenCart={() => setCartOpen(true)}
      />
      <main>
        <Hero />

        <Categories active={category} onSelect={setCategory} />
        <ProductGrid
          products={visible}
          onView={setSelected}
          onAdd={addToCart}
        />
      </main>
      <Footer />
      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          onAdd={addToCart}
        />
      )}
      <CartDrawer
        open={cartOpen}
        items={items}
        subtotal={subtotal}
        onClose={() => setCartOpen(false)}
        onChangeQty={changeQty}
        onRemove={removeItem}
        onClear={() => setCart([])}
      />
    </>
  )
}
