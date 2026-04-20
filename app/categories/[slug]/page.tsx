import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import {
  categories,
  getCategory,
  getProductsByCategory,
} from "@/lib/data";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = getCategory(params.slug);
  if (!category) notFound();

  const items = getProductsByCategory(params.slug);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-[420px] overflow-hidden bg-bone">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-12 text-cream lg:px-10 lg:pb-20">
          <Link
            href="/products"
            className="spec-number text-cream/70 hover:text-cream"
          >
            ← All departments
          </Link>
          <p className="spec-number mt-6 text-cream/70">
            Department — {category.name}
          </p>
          <h1 className="mt-3 font-display text-6xl leading-[0.95] tracking-tight lg:text-[120px]">
            {category.tagline.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="serif-italic">
              {category.tagline.split(" ").slice(-1)}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-cream/85">
            {category.description}
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="flex items-baseline justify-between border-b border-ink/15 pb-6">
          <h2 className="font-display text-3xl lg:text-4xl">
            {items.length}{" "}
            <span className="serif-italic text-ink/60">
              {items.length === 1 ? "product" : "products"}
            </span>
          </h2>
          <select className="border-b border-ink/20 bg-transparent py-1 text-sm focus:outline-none">
            <option>Featured</option>
            <option>Price · Low to High</option>
            <option>Rating</option>
          </select>
        </div>

        {items.length === 0 ? (
          <p className="mt-16 text-center text-ink/60">
            Nothing here yet — check back soon.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
