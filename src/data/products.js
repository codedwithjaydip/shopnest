export const CATEGORIES = [
  { id: "all", label: "All Products", image: "/images/categories/all.jpg" },
  { id: "electronics", label: "Electronics", image: "/images/categories/electronics.jpg" },
  { id: "fashion", label: "Fashion", image: "/images/categories/fashion.jpg" },
  { id: "home", label: "Home", image: "/images/categories/home.jpg" },
  { id: "beauty", label: "Beauty", image: "/images/categories/beauty.jpg" },
];

export const FALLBACK_IMAGE = "/images/fallback.svg";

const p = (id, name, category, price, rating, image, description) =>
  ({ id, name, category, price, rating, image: `/images/products/${image}.jpg`, description });

export const PRODUCTS = [
  p(1, "Wireless Headphones", "electronics", 2999, 4.5, "headphones", "Over-ear Bluetooth headphones with deep bass and 30-hour battery life."),
  p(2, "Smart Watch", "electronics", 4499, 4.3, "smartwatch", "Track steps, sleep and heart rate with a bright AMOLED display."),
  p(3, "Portable Speaker", "electronics", 1999, 4.2, "speaker", "Water-resistant speaker with 360° sound and 12 hours of playback."),
  p(4, "Running Shoes", "fashion", 3499, 4.6, "running-shoes", "Lightweight, breathable shoes with cushioned soles for daily runs."),
  p(5, "Denim Jacket", "fashion", 2799, 4.1, "denim-jacket", "Classic mid-wash denim jacket with a comfortable relaxed fit."),
  p(6, "Leather Backpack", "fashion", 3199, 4.4, "leather-backpack", "Spacious backpack with padded laptop sleeve and water-resistant finish."),
  p(7, "Cozy Sofa Cushion", "home", 899, 4.0, "sofa-cushion", "Soft, washable cushion cover set that adds warmth to any room."),
  p(8, "Table Lamp", "home", 1299, 4.5, "table-lamp", "Minimal warm-light lamp with a touch dimmer and USB charging port."),
  p(9, "Ceramic Mug Set", "home", 799, 4.3, "ceramic-mugs", "Set of four hand-glazed ceramic mugs, microwave and dishwasher safe."),
  p(10, "Vitamin C Serum", "beauty", 699, 4.2, "vitamin-c-serum", "Brightening serum with 15% vitamin C for a fresh, even-toned glow."),
  p(11, "Aloe Face Wash", "beauty", 349, 4.4, "aloe-face-wash", "Gentle daily cleanser enriched with aloe vera and cucumber extract."),
  p(12, "Matte Lipstick", "beauty", 499, 4.1, "matte-lipstick", "Long-lasting, creamy matte lipstick in a flattering rosewood shade."),
];
