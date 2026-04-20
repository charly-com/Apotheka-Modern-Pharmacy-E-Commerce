import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts, categories } from "@/lib/data";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <div className="relative">
      {/* ═══════════════════════════════════════════ HERO ═════════════════ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 pt-12 lg:px-10 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left: editorial copy */}
            <div className="lg:col-span-7 lg:pt-12">
              <p className="animate-on-load spec-number stagger-1 text-ink/60">
                № 001 — The Modern Pharmacy
              </p>
              <h1 className="animate-on-load stagger-2 mt-6 font-display text-[64px] leading-[0.92] tracking-[-0.02em] lg:text-[112px]">
                Medicine,
                <br />
                <span className="serif-italic text-sage-700">dispensed</span>
                <br />
                with care.
              </h1>
              <p className="animate-on-load stagger-3 mt-8 max-w-md text-pretty text-base leading-relaxed text-ink/70">
                Prescriptions, wellness essentials, and considered personal
                care — delivered discreetly from licensed pharmacists who still
                answer the phone.
              </p>

              <div className="animate-on-load stagger-4 mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/products"
                  className="group flex items-center gap-3 bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-cream transition-colors hover:bg-sage-700"
                >
                  Shop the apothecary
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
                <Link
                  href="/prescription"
                  className="link-underline text-sm uppercase tracking-[0.2em]"
                >
                  Upload prescription
                </Link>
              </div>

              {/* Trust stats */}
              <div className="animate-on-load stagger-5 mt-16 grid grid-cols-3 gap-6 border-t border-ink/15 pt-8">
                <div>
                  <p className="font-display text-3xl tabular">12k+</p>
                  <p className="spec-number mt-1 text-ink/60">Scripts filled</p>
                </div>
                <div>
                  <p className="font-display text-3xl tabular">2hr</p>
                  <p className="spec-number mt-1 text-ink/60">Delivery window</p>
                </div>
                <div>
                  <p className="font-display text-3xl tabular">4.9</p>
                  <p className="spec-number mt-1 text-ink/60">Patient rating</p>
                </div>
              </div>
            </div>

            {/* Right: hero image stack */}
            <div className="relative lg:col-span-5">
              <div className="animate-on-load stagger-3 relative aspect-[4/5] overflow-hidden bg-bone">
                <Image
                  src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1200&auto=format&fit=crop"
                  alt="Apothecary shelf"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="animate-on-load stagger-4 absolute -bottom-8 -left-8 hidden aspect-square w-48 overflow-hidden border-8 border-cream bg-bone lg:block">
                <Image
                  src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop"
                  alt="Wellness"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
              <div className="animate-on-load stagger-3 absolute -right-4 -top-4 rotate-6 bg-cream px-4 py-3 shadow-lg hidden lg:block">
                <p className="spec-number text-sage-700">Licensed · PCN</p>
                <p className="font-display text-lg">Pharmacists on call</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ CATEGORIES ═══════════ */}
      <section className="mx-auto mt-32 max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-end justify-between border-b border-ink/15 pb-6">
          <div>
            <p className="spec-number text-ink/60">№ 002 — Departments</p>
            <h2 className="mt-3 font-display text-5xl tracking-tight lg:text-6xl">
              Every aisle, <span className="serif-italic">considered.</span>
            </h2>
          </div>
          <Link href="/products" className="link-underline hidden text-sm lg:inline">
            See everything →
          </Link>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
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
                  № {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-3xl leading-none">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm text-cream/80 serif-italic">
                  {cat.tagline}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-widest opacity-0 transition-opacity group-hover:opacity-100">
                  Browse <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════ FEATURED ═════════════ */}
      <section className="mx-auto mt-32 max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-end justify-between border-b border-ink/15 pb-6">
          <div>
            <p className="spec-number text-ink/60">№ 003 — Pharmacist's Picks</p>
            <h2 className="mt-3 font-display text-5xl tracking-tight lg:text-6xl">
              Chosen, not <span className="serif-italic">stocked.</span>
            </h2>
          </div>
          <Link href="/products" className="link-underline hidden text-sm lg:inline">
            Shop all →
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {featured.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════ RX PROMISE ═══════════ */}
      <section className="mx-auto mt-32 max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-12 bg-sage-700 p-10 text-cream lg:grid-cols-2 lg:p-20">
          <div>
            <p className="spec-number text-sage-200">№ 004 — The Rx Promise</p>
            <h2 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight lg:text-6xl">
              Upload a script.
              <br />
              <span className="serif-italic">We do the rest.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-between gap-10">
            <p className="max-w-md text-pretty text-base leading-relaxed text-cream/80">
              Snap a photo of your prescription. A licensed pharmacist verifies
              it, dispenses it, and delivers it — often within two hours.
              Insurance claims handled. Refills remembered.
            </p>

            <div className="grid gap-6 sm:grid-cols-3">
              {[
                ["01", "Upload", "Photo or PDF"],
                ["02", "Verify", "Licensed review"],
                ["03", "Deliver", "2-hour window"],
              ].map(([n, t, d]) => (
                <div key={n} className="border-t border-cream/30 pt-4">
                  <p className="spec-number text-sage-200">Step {n}</p>
                  <p className="mt-2 font-display text-2xl">{t}</p>
                  <p className="mt-1 text-xs text-cream/70">{d}</p>
                </div>
              ))}
            </div>

            <Link
              href="/prescription"
              className="group mt-4 inline-flex w-fit items-center gap-3 border border-cream px-8 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:bg-cream hover:text-sage-700"
            >
              Start your upload
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ EDITORIAL ════════════ */}
      <section className="mx-auto mt-32 max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="spec-number text-ink/60">№ 005 — The Journal</p>
            <h2 className="mt-3 font-display text-5xl leading-[1.05] tracking-tight lg:text-6xl">
              Notes from the <span className="serif-italic">dispensary.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
              Pharmacist-written guides on the questions we get asked most —
              between the counter and the till.
            </p>
            <Link href="#" className="link-underline mt-6 inline-block text-sm uppercase tracking-[0.2em]">
              Read the journal →
            </Link>
          </div>

          <div className="grid gap-8 lg:col-span-7 lg:grid-cols-2">
            {[
              {
                tag: "Wellness",
                title: "The case for magnesium, after dark.",
                excerpt: "Why glycinate, and why at night.",
                img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop",
              },
              {
                tag: "Skincare",
                title: "Starting retinol without the sting.",
                excerpt: "A pharmacist's three-week protocol.",
                img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&auto=format&fit=crop",
              },
            ].map((a, i) => (
              <Link key={i} href="#" className="group flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-bone">
                  <Image
                    src={a.img}
                    alt={a.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-4">
                  <p className="spec-number text-sage-700">{a.tag}</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink/60">{a.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════ QUOTE ════════════════ */}
      <section className="mx-auto mt-32 max-w-[1400px] px-6 lg:px-10">
        <blockquote className="mx-auto max-w-4xl text-center">
          <p className="font-display text-4xl leading-[1.15] tracking-tight text-balance lg:text-6xl">
            <span className="serif-italic text-sage-700">"</span>
            Care is in the details.
            <br />
            The label you can read, the pharmacist you can reach,
            <br />
            the package that arrives <span className="serif-italic">on time.</span>
            <span className="serif-italic text-sage-700">"</span>
          </p>
          <footer className="mt-8 spec-number text-ink/60">
            Dr. Adaeze Nwosu · Superintendent Pharmacist
          </footer>
        </blockquote>
      </section>
    </div>
  );
}
