import Link from "next/link";
import Image from "next/image";
import { categories, getProductsByCategory } from "@/lib/data";

export default function CategoriesIndexPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
      <div className="border-b border-ink/15 pb-8">
        <p className="spec-number text-ink/60">All Departments</p>
        <h1 className="mt-3 font-display text-6xl tracking-tight lg:text-7xl">
          Choose your <span className="serif-italic">aisle.</span>
        </h1>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, i) => {
          const count = getProductsByCategory(cat.slug).length;
          return (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group relative flex aspect-[5/6] overflow-hidden bg-bone"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="relative z-10 mt-auto w-full p-6 text-cream">
                <p className="spec-number text-cream/70">
                  № {String(i + 1).padStart(2, "0")} · {count} items
                </p>
                <h3 className="mt-2 font-display text-3xl leading-none">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm text-cream/80 serif-italic">
                  {cat.tagline}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
