import SafeImage from "./SafeImage.jsx";

export default function ProductVisual({ product, large = false }) {
  return (
    <div className={`media${large ? " media--lg" : ""}`}>
      <SafeImage src={product.image} alt={product.name} />
    </div>
  );
}
