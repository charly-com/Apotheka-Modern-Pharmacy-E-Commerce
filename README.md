# Apotheka — Modern Pharmacy E-Commerce

A production-ready **Next.js 14 + TypeScript** sample for a modern pharmacy
storefront. Built as a pitch deliverable — the aesthetic, architecture,
and feature set are meant to demonstrate the level of craft possible
before specs are finalised.

---

## Running locally

```bash
npm install
npm run dev
```

Open **http://localhost:3000**.

---

## Pages included

| Route | Purpose |
|---|---|
| `/` | Editorial homepage — hero, categories, featured, Rx promise, journal, quote |
| `/products` | Shop all — filters, sort, full grid |
| `/products/[slug]` | Product detail — gallery, ingredients, warnings, add-to-cart |
| `/categories` | Index of all departments |
| `/categories/[slug]` | Category landing — 6 departments pre-built |
| `/cart` | Live basket — localStorage-persisted, quantity controls, delivery logic |
| `/prescription` | **Rx upload flow** — the key differentiator vs. generic e-commerce |
| `/account` | Patient dashboard — active Rx, refills, order history |
| `/404` | Not found (themed) |

---

## Architecture

```
app/                  # Next.js App Router — file-based routing, RSC by default
├── layout.tsx        # Fonts, CartProvider, Navbar, Footer
├── globals.css       # Design tokens + utilities
├── page.tsx          # Homepage
├── products/         # Shop + detail
├── categories/       # Category landing pages (statically generated)
├── cart/             # Basket
├── prescription/     # Rx upload
└── account/          # Patient area

components/           # Reusable UI
├── Navbar.tsx
├── Footer.tsx
├── ProductCard.tsx
└── ProductDetailClient.tsx

lib/                  # Data + logic
├── types.ts          # Product, Category, CartItem types
├── data.ts           # 12 sample products, 6 categories, helpers
└── cart-context.tsx  # Cart state + localStorage persistence
```

**Stack:** Next.js 14 · React 18 · TypeScript 5 · Tailwind CSS 3 · Google Fonts (Fraunces, Inter, JetBrains Mono)

---

## Design direction

Not the usual clinical-blue pharmacy site. This is **editorial apothecary** —
a cream-and-sage palette, a Fraunces display serif paired with Inter,
JetBrains Mono for lab-style "spec numbers", a subtle grain texture
overlay, and thoughtful use of italic flourishes. The reference
points are premium wellness brands, independent bookshops, and
old European chemists' signage — not CVS.

**Design tokens** live in `tailwind.config.ts` and `app/globals.css`
and are trivial to rebrand for a different client.

---

## Implemented features

- ✅ Full cart with localStorage persistence, line-item controls, delivery threshold
- ✅ Static generation of category and product pages (`generateStaticParams`)
- ✅ Prescription upload form with file handling and success state
- ✅ Type-safe data layer — swap `lib/data.ts` for a CMS or DB call and everything works
- ✅ Responsive mobile-first layouts across all pages
- ✅ Accessible (semantic HTML, ARIA labels, keyboard-friendly)
- ✅ NGN currency formatting (easy to change locale)

## Ready to wire up (next phase)

- Payment gateway (Paystack / Flutterwave / Stripe)
- Real backend (Supabase / Postgres + Prisma recommended)
- Authentication (NextAuth / Clerk)
- Pharmacist admin dashboard
- SMS / email notifications (Termii / Resend)
- Real-time order tracking
- Insurance claim integration

---

## For the client

Everything in this sample is real working code — nothing is mocked in a
way that can't be swapped for a live integration. The data layer is
intentionally isolated in `lib/data.ts` so the backend can be plugged
in without touching any UI.

Happy to walk through the codebase live and discuss scope for v1.
