import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProduct, products, formatPrice } from "@/lib/data";
import ProductDetailClient from "@/components/ProductDetailClient";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-12 lg:px-10 lg:py-16">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-xs text-ink/60">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-ink">Products</Link>
        <span>/</span>
        <Link
          href={`/categories/${product.category}`}
          className="hover:text-ink capitalize"
        >
          {product.category.replace("-", " & ")}
        </Link>
        <span>/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <div>
          <div className="relative aspect-square overflow-hidden bg-bone">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            {product.requiresPrescription && (
              <span className="spec-number absolute left-4 top-4 bg-ink px-3 py-1.5 text-cream">
                Prescription Required
              </span>
            )}
          </div>
          {/* Thumbnail row placeholder */}
          <div className="mt-4 grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="relative aspect-square overflow-hidden bg-bone/60 opacity-70 hover:opacity-100 cursor-pointer transition-opacity"
              >
                <Image
                  src={product.image}
                  alt=""
                  fill
                  sizes="100px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="spec-number text-sage-700">{product.brand}</p>
          <h1 className="mt-3 font-display text-5xl leading-[1.02] tracking-tight lg:text-6xl">
            {product.name}
          </h1>
          <p className="mt-3 text-base text-ink/70 serif-italic">
            {product.subtitle}
          </p>

          <div className="mt-6 flex items-center gap-4 border-y border-ink/15 py-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl tabular">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-ink/40 line-through tabular">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <div className="ml-auto flex items-center gap-2 text-sm text-ink/60">
              <span>★★★★★</span>
              <span className="tabular">{product.rating}</span>
              <span>· {product.reviewCount} reviews</span>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-ink/80">
            {product.description}
          </p>

          <ProductDetailClient product={product} />

          {/* Specs — accordion-style */}
          <div className="mt-10 space-y-6">
            {product.activeIngredients.length > 0 && (
              <div className="border-t border-ink/15 pt-6">
                <h3 className="spec-number text-ink/60">Active Ingredients</h3>
                <ul className="mt-3 space-y-1.5">
                  {product.activeIngredients.map((ing) => (
                    <li
                      key={ing.name}
                      className="flex justify-between text-sm"
                    >
                      <span>{ing.name}</span>
                      <span className="tabular text-ink/60">{ing.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-ink/15 pt-6">
              <h3 className="spec-number text-ink/60">Directions for Use</h3>
              <p className="mt-3 text-sm text-ink/80">{product.usage}</p>
            </div>

            {product.warnings.length > 0 && (
              <div className="border-t border-ink/15 pt-6">
                <h3 className="spec-number text-rust">Warnings</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink/80">
                  {product.warnings.map((w) => (
                    <li key={w} className="flex gap-2">
                      <span className="text-rust">—</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-ink/15 pt-6">
              <h3 className="spec-number text-ink/60">Availability</h3>
              <p className="mt-3 text-sm">
                {product.inStock ? (
                  <span className="text-sage-700">
                    ● In stock · {product.stockCount} units · ships within 2 hours
                  </span>
                ) : (
                  <span className="text-rust">● Out of stock</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-32">
          <div className="flex items-end justify-between border-b border-ink/15 pb-6">
            <h2 className="font-display text-4xl tracking-tight lg:text-5xl">
              You may also <span className="serif-italic">consider.</span>
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
