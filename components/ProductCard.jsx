// components/ProductCard.jsx
import Link from "next/link";
import { formatPrice, isLightImage, isCoverImage, isPhotoImage } from "../data/products";

export function ProductImage({ product, className = "" }) {
  const src = product.images && product.images[0];
  if (src) {
    return (
      <img
        src={src}
        alt={product.name}
        className={[
          "w-full h-full",
          isCoverImage(src) || isPhotoImage(src) ? "object-cover" : "object-contain p-4",
          isLightImage(src) ? "bg-white" : "bg-white/[0.03]",
          className,
        ].join(" ")}
      />
    );
  }
  return (
    <div
      className={[
        "w-full h-full flex items-center justify-center bg-white/5",
        "text-xs uppercase tracking-[0.22em] text-white/40",
        className,
      ].join(" ")}
    >
      Photo coming
    </div>
  );
}

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="vx-card overflow-hidden flex flex-col transition hover:border-white/30"
    >
      <div className="aspect-square">
        <ProductImage product={product} />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="text-xs uppercase tracking-[0.18em] text-brand">
          {product.category}
        </div>
        <div className="mt-2 font-heading uppercase tracking-[0.10em] text-lg">
          {product.name}
        </div>
        <p className="mt-2 text-white/70 leading-relaxed flex-1">
          {product.tagline}
        </p>
        <div className="mt-4 text-white/90">
          {product.status === "sold-out" ? "Sold out" : formatPrice(product.price)}
        </div>
      </div>
    </Link>
  );
}
