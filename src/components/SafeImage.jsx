import { useState } from "react";
import { FALLBACK_IMAGE } from "../data/products.js";

/** <img> that swaps to a neutral fallback once if the source fails to load. */
export default function SafeImage({ src, alt, className = "", width = 600, height = 450 }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      className={className}
      src={failed ? FALLBACK_IMAGE : src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
