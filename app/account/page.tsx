import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
      <div className="border-b border-ink/15 pb-8">
        <p className="spec-number text-ink/60">My Apotheka</p>
        <h1 className="mt-3 font-display text-6xl tracking-tight lg:text-7xl">
          Welcome back, <span className="serif-italic">Chidinma.</span>
        </h1>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Sidebar nav */}
        <aside className="lg:sticky lg:top-32 lg:h-fit">
          <ul className="space-y-1 text-sm">
            {[
              ["Dashboard", true],
              ["Prescriptions", false],
              ["Orders", false],
              ["Subscriptions", false],
              ["Health profile", false],
              ["Addresses", false],
              ["Payment methods", false],
              ["Sign out", false],
            ].map(([label, active]) => (
              <li key={label as string}>
                <button
                  className={`flex w-full items-center justify-between border-l-2 px-4 py-2 text-left transition-colors ${
                    active
                      ? "border-sage-700 bg-bone font-medium"
                      : "border-transparent hover:bg-bone/50"
                  }`}
                >
                  {label}
                  <span className="text-ink/30">→</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main */}
        <div className="space-y-10">
          {/* Quick cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { label: "Active prescriptions", value: "3", sub: "Next refill in 4 days" },
              { label: "Lifetime orders", value: "24", sub: "₦184,500 saved" },
              { label: "Wellness streak", value: "42d", sub: "Keep it going" },
            ].map((c) => (
              <div key={c.label} className="bg-bone p-6">
                <p className="spec-number text-ink/60">{c.label}</p>
                <p className="mt-2 font-display text-5xl tabular">{c.value}</p>
                <p className="mt-1 text-xs text-ink/60 serif-italic">{c.sub}</p>
              </div>
            ))}
          </div>

          {/* Prescriptions */}
          <section>
            <div className="flex items-end justify-between border-b border-ink/15 pb-4">
              <h2 className="font-display text-3xl">Active prescriptions</h2>
              <Link href="/prescription" className="link-underline text-sm">
                + New upload
              </Link>
            </div>
            <ul className="mt-6 divide-y divide-ink/10">
              {[
                { name: "Metformin 500mg", refills: 2, next: "Apr 24", status: "Ready" },
                { name: "Lisinopril 10mg", refills: 5, next: "May 08", status: "Ready" },
                { name: "Atorvastatin 20mg", refills: 1, next: "Apr 30", status: "Review" },
              ].map((rx) => (
                <li
                  key={rx.name}
                  className="flex items-center justify-between py-4"
                >
                  <div>
                    <p className="font-display text-xl">{rx.name}</p>
                    <p className="mt-1 text-xs text-ink/60">
                      {rx.refills} refills remaining · Next: {rx.next}
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <span
                      className={`spec-number ${
                        rx.status === "Ready" ? "text-sage-700" : "text-ochre"
                      }`}
                    >
                      ● {rx.status}
                    </span>
                    <button className="bg-ink px-5 py-2 text-xs uppercase tracking-widest text-cream hover:bg-sage-700">
                      Refill
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Recent orders */}
          <section>
            <div className="flex items-end justify-between border-b border-ink/15 pb-4">
              <h2 className="font-display text-3xl">Recent orders</h2>
              <Link href="#" className="link-underline text-sm">
                View all →
              </Link>
            </div>
            <ul className="mt-6 space-y-3">
              {[
                { id: "APX-48291", date: "Apr 18, 2026", total: "₦12,400", status: "Delivered" },
                { id: "APX-48120", date: "Apr 11, 2026", total: "₦8,200", status: "Delivered" },
                { id: "APX-47982", date: "Apr 02, 2026", total: "₦24,700", status: "Delivered" },
              ].map((o) => (
                <li
                  key={o.id}
                  className="flex items-center justify-between bg-bone/50 px-5 py-4"
                >
                  <div className="flex items-center gap-8">
                    <span className="spec-number">{o.id}</span>
                    <span className="text-sm text-ink/70">{o.date}</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="tabular text-sm">{o.total}</span>
                    <span className="spec-number text-sage-700">✓ {o.status}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
