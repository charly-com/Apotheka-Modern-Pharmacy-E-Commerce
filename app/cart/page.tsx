"use client";

import { useCart } from "@/lib/cart-context";
import { getProductById, formatPrice } from "@/lib/data";
import Link from "next/link";
import Image from "next/image";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, clearCart, itemCount } =
    useCart();

  const delivery = subtotal >= 15000 || subtotal === 0 ? 0 : 1500;
  const total = subtotal + delivery;

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
      <div className="border-b border-ink/15 pb-8">
        <p className="spec-number text-ink/60">Your Basket</p>
        <h1 className="mt-3 font-display text-6xl tracking-tight lg:text-7xl">
          The <span className="serif-italic">basket.</span>
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-24 flex flex-col items-center text-center">
          <div className="font-display text-6xl text-ink/20">∅</div>
          <h2 className="mt-6 font-display text-3xl">
            Nothing in here <span className="serif-italic">yet.</span>
          </h2>
          <p className="mt-3 max-w-md text-ink/60">
            Browse the apothecary — everything from prescriptions to evening
            tinctures is waiting.
          </p>
          <Link
            href="/products"
            className="mt-8 bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-cream hover:bg-sage-700"
          >
            Start shopping →
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_420px]">
          {/* Line items */}
          <div>
            <div className="flex items-center justify-between pb-4">
              <p className="text-sm text-ink/60 tabular">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </p>
              <button
                onClick={clearCart}
                className="text-xs uppercase tracking-widest text-ink/50 hover:text-rust"
              >
                Empty basket
              </button>
            </div>

            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={item.productId} className="flex gap-6 py-6">
                    <Link
                      href={`/products/${product.slug}`}
                      className="relative h-32 w-24 shrink-0 overflow-hidden bg-bone sm:h-40 sm:w-32"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="spec-number text-ink/50">
                            {product.brand}
                          </p>
                          <Link
                            href={`/products/${product.slug}`}
                            className="mt-1 font-display text-2xl leading-tight hover:text-sage-700"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 text-xs text-ink/60">
                            {product.subtitle}
                          </p>
                          {product.requiresPrescription && (
                            <span className="spec-number mt-2 inline-block bg-ink px-2 py-0.5 text-cream">
                              Rx
                            </span>
                          )}
                        </div>
                        <p className="font-medium tabular">
                          {formatPrice(product.price * item.quantity)}
                        </p>
                      </div>

                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border border-ink/20">
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            className="flex h-9 w-9 items-center justify-center hover:bg-bone"
                            aria-label="Decrease"
                          >
                            −
                          </button>
                          <span className="w-9 text-center text-sm tabular">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            className="flex h-9 w-9 items-center justify-center hover:bg-bone"
                            aria-label="Increase"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-xs uppercase tracking-widest text-ink/50 hover:text-rust"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-32 lg:h-fit">
            <div className="bg-bone p-8">
              <h2 className="font-display text-3xl">Order summary</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink/70">Subtotal</dt>
                  <dd className="tabular">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink/70">Delivery</dt>
                  <dd className="tabular">
                    {delivery === 0 ? (
                      <span className="text-sage-700">Free</span>
                    ) : (
                      formatPrice(delivery)
                    )}
                  </dd>
                </div>
                {delivery > 0 && (
                  <p className="text-xs text-ink/60 serif-italic">
                    Spend {formatPrice(15000 - subtotal)} more for free delivery.
                  </p>
                )}
                <div className="flex justify-between border-t border-ink/20 pt-3 text-lg font-medium">
                  <dt>Total</dt>
                  <dd className="tabular">{formatPrice(total)}</dd>
                </div>
              </dl>

              <button className="mt-6 w-full bg-ink py-4 text-sm uppercase tracking-[0.2em] text-cream hover:bg-sage-700">
                Proceed to checkout →
              </button>

              <p className="mt-4 text-center text-xs text-ink/60">
                Secure checkout · Discreet packaging
              </p>
            </div>

            <div className="mt-6 space-y-3 text-xs text-ink/60">
              <div className="flex items-start gap-2">
                <span className="text-sage-700">✓</span>
                <span>Licensed pharmacist review before dispatch</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-sage-700">✓</span>
                <span>2-hour delivery window across Lagos</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-sage-700">✓</span>
                <span>30-day returns on unopened items</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
