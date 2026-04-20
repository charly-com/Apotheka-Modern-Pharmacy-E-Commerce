"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/types";
import Link from "next/link";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product.id, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mt-8 flex flex-col gap-4">
      {/* Quantity selector */}
      <div className="flex items-center gap-6">
        <span className="spec-number text-ink/60">Quantity</span>
        <div className="flex items-center border border-ink/20">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="flex h-12 w-12 items-center justify-center hover:bg-bone"
            aria-label="Decrease"
          >
            −
          </button>
          <span className="w-12 text-center tabular">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="flex h-12 w-12 items-center justify-center hover:bg-bone"
            aria-label="Increase"
          >
            +
          </button>
        </div>
      </div>

      {/* CTAs */}
      {product.requiresPrescription ? (
        <div className="flex flex-col gap-3">
          <Link
            href="/prescription"
            className="group flex items-center justify-center gap-3 bg-ink py-4 text-sm uppercase tracking-[0.2em] text-cream transition-colors hover:bg-sage-700"
          >
            Upload prescription to order
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <p className="text-xs text-ink/60">
            A licensed pharmacist will review and confirm before dispensing.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleAdd}
            disabled={!product.inStock}
            className="flex flex-1 items-center justify-center gap-3 bg-ink py-4 text-sm uppercase tracking-[0.2em] text-cream transition-colors hover:bg-sage-700 disabled:opacity-40"
          >
            {added ? "Added to cart ✓" : product.inStock ? "Add to cart" : "Out of stock"}
          </button>
          <button className="border border-ink px-6 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:bg-ink hover:text-cream">
            ♡ Save
          </button>
        </div>
      )}
    </div>
  );
}
