"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useState } from "react";

export default function Navbar() {
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Announcement bar */}
      <div className="relative z-50 overflow-hidden bg-ink text-cream">
        <div className="flex animate-marquee whitespace-nowrap py-2 text-[11px] uppercase tracking-[0.25em]">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-12 px-6">
              <span>Free delivery over ₦15,000</span>
              <span className="text-sage-300">✦</span>
              <span>Licensed pharmacists on call 8am–10pm</span>
              <span className="text-sage-300">✦</span>
              <span>Discreet packaging, always</span>
              <span className="text-sage-300">✦</span>
              <span>Est. 2025 · Lagos</span>
              <span className="text-sage-300">✦</span>
            </div>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-10">
          {/* Left nav */}
          <nav className="hidden flex-1 items-center gap-8 text-sm lg:flex">
            <Link href="/categories/prescription" className="link-underline">
              Prescriptions
            </Link>
            <Link href="/categories/wellness" className="link-underline">
              Wellness
            </Link>
            <Link href="/categories/skincare" className="link-underline">
              Skincare
            </Link>
            <Link href="/prescription" className="link-underline text-sage-700">
              Upload Script
            </Link>
          </nav>

          {/* Wordmark */}
          <Link
            href="/"
            className="flex flex-col items-center leading-none lg:mx-auto"
          >
            <span className="font-display text-3xl tracking-tight lg:text-4xl">
              Apotheka
            </span>
            <span className="spec-number mt-1 text-ink/60">
              Pharmacy · Est. MMXXV
            </span>
          </Link>

          {/* Right nav */}
          <div className="flex flex-1 items-center justify-end gap-6 text-sm">
            <button
              aria-label="Search"
              className="hidden items-center gap-2 lg:flex link-underline"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
              </svg>
              Search
            </button>
            <Link href="/account" className="hidden link-underline lg:inline">
              Account
            </Link>
            <Link
              href="/cart"
              className="relative flex items-center gap-2"
              aria-label={`Cart, ${itemCount} items`}
            >
              <span className="link-underline">Cart</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[10px] font-medium text-cream tabular">
                {itemCount}
              </span>
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden"
              aria-label="Menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-ink/10 bg-cream lg:hidden">
            <nav className="flex flex-col gap-1 px-6 py-4 text-sm">
              <Link href="/categories/prescription" onClick={() => setMobileOpen(false)} className="py-2">
                Prescriptions
              </Link>
              <Link href="/categories/wellness" onClick={() => setMobileOpen(false)} className="py-2">
                Wellness
              </Link>
              <Link href="/categories/skincare" onClick={() => setMobileOpen(false)} className="py-2">
                Skincare
              </Link>
              <Link href="/categories/first-aid" onClick={() => setMobileOpen(false)} className="py-2">
                First Aid
              </Link>
              <Link href="/categories/mother-baby" onClick={() => setMobileOpen(false)} className="py-2">
                Mother &amp; Baby
              </Link>
              <Link href="/categories/personal-care" onClick={() => setMobileOpen(false)} className="py-2">
                Personal Care
              </Link>
              <Link href="/prescription" onClick={() => setMobileOpen(false)} className="py-2 text-sage-700">
                Upload Script →
              </Link>
              <Link href="/account" onClick={() => setMobileOpen(false)} className="py-2">
                Account
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
