import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-[2] mt-32 border-t border-ink/10 bg-ink text-cream">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Brand block */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-6xl leading-none tracking-tight lg:text-7xl">
              Apotheka.
            </h2>
            <p className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-cream/70">
              A modern pharmacy, quietly rethought. We dispense prescriptions,
              curate wellness, and deliver with discretion — the way your
              neighborhood chemist always should have.
            </p>
            <div className="mt-10">
              <span className="spec-number text-cream/50">Newsletter</span>
              <div className="mt-3 flex max-w-sm border-b border-cream/30 pb-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent text-sm placeholder:text-cream/40 focus:outline-none"
                />
                <button className="text-sm uppercase tracking-widest text-cream/80 hover:text-cream">
                  Subscribe →
                </button>
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 lg:col-span-7 lg:grid-cols-4">
            <div>
              <h3 className="spec-number text-cream/50">Shop</h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li><Link href="/categories/prescription" className="hover:text-sage-200">Prescriptions</Link></li>
                <li><Link href="/categories/wellness" className="hover:text-sage-200">Wellness</Link></li>
                <li><Link href="/categories/skincare" className="hover:text-sage-200">Skincare</Link></li>
                <li><Link href="/categories/first-aid" className="hover:text-sage-200">First Aid</Link></li>
                <li><Link href="/categories/mother-baby" className="hover:text-sage-200">Mother &amp; Baby</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="spec-number text-cream/50">Services</h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li><Link href="/prescription" className="hover:text-sage-200">Upload Script</Link></li>
                <li><Link href="#" className="hover:text-sage-200">Pharmacist Chat</Link></li>
                <li><Link href="#" className="hover:text-sage-200">Refill Reminders</Link></li>
                <li><Link href="#" className="hover:text-sage-200">Subscriptions</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="spec-number text-cream/50">Care</h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li><Link href="#" className="hover:text-sage-200">Contact</Link></li>
                <li><Link href="#" className="hover:text-sage-200">Shipping</Link></li>
                <li><Link href="#" className="hover:text-sage-200">Returns</Link></li>
                <li><Link href="#" className="hover:text-sage-200">FAQ</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="spec-number text-cream/50">Firm</h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li><Link href="#" className="hover:text-sage-200">About</Link></li>
                <li><Link href="#" className="hover:text-sage-200">Pharmacists</Link></li>
                <li><Link href="#" className="hover:text-sage-200">Licenses</Link></li>
                <li><Link href="#" className="hover:text-sage-200">Privacy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-cream/15 pt-8 text-xs text-cream/50 lg:flex-row">
          <p>© {new Date().getFullYear()} Apotheka Pharmacy Ltd. All rights reserved.</p>
          <p className="spec-number">
            PCN Lic. · 00-APX-2025 · Lagos, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
