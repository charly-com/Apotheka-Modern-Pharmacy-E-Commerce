import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/data";
import Link from "next/link";

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
      {/* Header */}
      <div className="flex flex-col gap-6 border-b border-ink/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="spec-number text-ink/60">The Apothecary</p>
          <h1 className="mt-3 font-display text-6xl tracking-tight lg:text-7xl">
            Everything, <span className="serif-italic">in stock.</span>
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-ink/70">
            {products.length} items across {categories.length} departments —
            dispensed, curated, or gently sourced from brands we trust.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="spec-number text-ink/50">Sort</span>
          <select className="border-b border-ink/20 bg-transparent py-1 focus:outline-none">
            <option>Featured</option>
            <option>Price · Low to High</option>
            <option>Price · High to Low</option>
            <option>Rating</option>
          </select>
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
        {/* Sidebar filters */}
        <aside className="lg:sticky lg:top-32 lg:h-fit">
          <h3 className="spec-number text-ink/60">Departments</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/products" className="font-medium">
                All ({products.length})
              </Link>
            </li>
            {categories.map((c) => {
              const count = products.filter((p) => p.category === c.slug).length;
              return (
                <li key={c.slug}>
                  <Link
                    href={`/categories/${c.slug}`}
                    className="flex justify-between text-ink/70 hover:text-ink"
                  >
                    <span>{c.name}</span>
                    <span className="tabular text-ink/40">{count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <h3 className="spec-number mt-10 text-ink/60">Filter</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
            <li>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-sage-700" /> In stock
              </label>
            </li>
            <li>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-sage-700" /> On sale
              </label>
            </li>
            <li>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-sage-700" /> Prescription
              </label>
            </li>
            <li>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-sage-700" /> Non-prescription
              </label>
            </li>
          </ul>
        </aside>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-3 lg:gap-8">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
