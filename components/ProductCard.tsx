"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/data";
import type { Product } from "@/lib/types";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-bone">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.requiresPrescription && (
            <span className="spec-number bg-ink px-2 py-1 text-cream">
              Rx
            </span>
          )}
          {product.compareAtPrice && (
            <span className="spec-number bg-rust px-2 py-1 text-cream">
              Save
            </span>
          )}
          {product.tags.includes("bestseller") && (
            <span className="spec-number bg-sage-700 px-2 py-1 text-cream">
              Bestseller
            </span>
          )}
        </div>

        {/* Quick add */}
        <button
          onClick={handleAdd}
          className="absolute bottom-3 left-3 right-3 translate-y-2 bg-ink py-3 text-xs uppercase tracking-[0.2em] text-cream opacity-0 transition-all duration-300 ease-out hover:bg-sage-700 group-hover:translate-y-0 group-hover:opacity-100"
        >
          {added ? "Added ✓" : "Quick add"}
        </button>
      </div>

      {/* Info */}
      <div className="mt-4 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <p className="spec-number text-ink/50">{product.brand}</p>
          <div className="flex items-center gap-1 text-xs text-ink/60">
            <span>★</span>
            <span className="tabular">{product.rating}</span>
          </div>
        </div>
        <h3 className="font-display text-lg leading-tight">{product.name}</h3>
        <p className="text-xs text-ink/60">{product.subtitle}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-medium tabular">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-ink/40 line-through tabular">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
