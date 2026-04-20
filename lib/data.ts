import type { Category, Product } from "./types";

export const categories: Category[] = [
  {
    slug: "prescription",
    name: "Prescription",
    tagline: "Dispensed with care",
    description:
      "Licensed pharmacists review every prescription. Upload your script, we handle the rest.",
    image:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1200&auto=format&fit=crop",
  },
  {
    slug: "wellness",
    name: "Wellness",
    tagline: "Daily rituals",
    description:
      "Vitamins, supplements, and considered essentials for the long game.",
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1200&auto=format&fit=crop",
  },
  {
    slug: "skincare",
    name: "Skincare",
    tagline: "Dermatologist-grade",
    description:
      "Clinical formulations from brands pharmacists actually recommend.",
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=1200&auto=format&fit=crop",
  },
  {
    slug: "first-aid",
    name: "First Aid",
    tagline: "Prepared, always",
    description: "The essentials, kept within reach — for the unexpected.",
    image:
      "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=1200&auto=format&fit=crop",
  },
  {
    slug: "mother-baby",
    name: "Mother & Baby",
    tagline: "Gentle beginnings",
    description: "Pediatrician-approved care for your smallest loves.",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1200&auto=format&fit=crop",
  },
  {
    slug: "personal-care",
    name: "Personal Care",
    tagline: "Everyday elevated",
    description: "Oral, hair, and body care chosen with intention.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1200&auto=format&fit=crop",
  },
];

export const products: Product[] = [
  {
    id: "p-001",
    slug: "amoxicillin-500mg",
    name: "Amoxicillin",
    brand: "Generic",
    category: "prescription",
    subtitle: "500mg Capsules · 21 count",
    description:
      "A broad-spectrum antibiotic used to treat bacterial infections of the respiratory tract, urinary tract, and skin. Prescription required — upload your script at checkout.",
    price: 2400,
    image:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&auto=format&fit=crop",
    requiresPrescription: true,
    inStock: true,
    stockCount: 48,
    activeIngredients: [{ name: "Amoxicillin trihydrate", amount: "500mg" }],
    usage: "Take one capsule three times daily, or as directed by your doctor.",
    warnings: [
      "Do not take if allergic to penicillin.",
      "Complete the full course as prescribed.",
      "Consult your pharmacist about drug interactions.",
    ],
    tags: ["antibiotic", "rx"],
    rating: 4.8,
    reviewCount: 142,
    featured: true,
  },
  {
    id: "p-002",
    slug: "magnesium-glycinate",
    name: "Magnesium Glycinate",
    brand: "Apotheka Reserve",
    category: "wellness",
    subtitle: "400mg · 90 capsules",
    description:
      "Chelated magnesium in its most bioavailable form. Supports restful sleep, muscle recovery, and a calm nervous system. Formulated without fillers.",
    price: 3200,
    compareAtPrice: 3800,
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 124,
    activeIngredients: [{ name: "Magnesium (as glycinate)", amount: "400mg" }],
    usage: "Take 2 capsules with water in the evening.",
    warnings: ["Consult your physician if pregnant or nursing."],
    tags: ["supplement", "sleep", "bestseller"],
    rating: 4.9,
    reviewCount: 892,
    featured: true,
  },
  {
    id: "p-003",
    slug: "vitamin-d3-k2",
    name: "Vitamin D3 + K2",
    brand: "Apotheka Reserve",
    category: "wellness",
    subtitle: "5000 IU · 60 softgels",
    description:
      "A synergistic pairing. D3 for absorption, K2 to direct calcium where it belongs. In cold-pressed organic olive oil.",
    price: 2800,
    image:
      "https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 78,
    activeIngredients: [
      { name: "Vitamin D3 (cholecalciferol)", amount: "5000 IU" },
      { name: "Vitamin K2 (MK-7)", amount: "100mcg" },
    ],
    usage: "One softgel daily with a meal containing fat.",
    warnings: ["Consult physician if on blood thinners."],
    tags: ["supplement", "bones", "immunity"],
    rating: 4.7,
    reviewCount: 453,
    featured: true,
  },
  {
    id: "p-004",
    slug: "retinol-serum",
    name: "Clinical Retinol 0.3%",
    brand: "Dermalogy",
    category: "skincare",
    subtitle: "Encapsulated serum · 30ml",
    description:
      "A pharmacist's pick. Time-released retinol in a buffered niacinamide base — effective, without the sting.",
    price: 8500,
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 31,
    activeIngredients: [
      { name: "Retinol", amount: "0.3%" },
      { name: "Niacinamide", amount: "4%" },
    ],
    usage: "Apply 2–3 drops to clean skin in the evening. Use SPF daily.",
    warnings: [
      "Do not use during pregnancy.",
      "Introduce gradually — 2x weekly for the first month.",
    ],
    tags: ["skincare", "anti-aging", "editor-pick"],
    rating: 4.8,
    reviewCount: 612,
    featured: true,
  },
  {
    id: "p-005",
    slug: "mineral-spf-50",
    name: "Mineral Defense SPF 50",
    brand: "Dermalogy",
    category: "skincare",
    subtitle: "Tinted zinc shield · 50ml",
    description:
      "100% mineral filters. No white cast, no heavy feel — just daily protection you'll actually wear.",
    price: 6200,
    image:
      "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 56,
    activeIngredients: [{ name: "Zinc oxide", amount: "22%" }],
    usage: "Apply generously 15 minutes before sun exposure. Reapply every 2 hours.",
    warnings: ["For external use only."],
    tags: ["skincare", "sun-care"],
    rating: 4.9,
    reviewCount: 1204,
  },
  {
    id: "p-006",
    slug: "paracetamol-500mg",
    name: "Paracetamol",
    brand: "Generic",
    category: "first-aid",
    subtitle: "500mg tablets · 24 count",
    description:
      "For mild to moderate pain and fever. The quiet workhorse of the medicine cabinet.",
    price: 800,
    image:
      "https://images.unsplash.com/photo-1550572017-9f8d3aa61df1?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 312,
    activeIngredients: [{ name: "Paracetamol", amount: "500mg" }],
    usage: "1–2 tablets every 4–6 hours. Do not exceed 8 in 24 hours.",
    warnings: [
      "Do not combine with other paracetamol-containing products.",
      "Consult physician for use beyond 3 days.",
    ],
    tags: ["otc", "pain-relief"],
    rating: 4.6,
    reviewCount: 2341,
  },
  {
    id: "p-007",
    slug: "first-aid-kit",
    name: "Considered First Aid Kit",
    brand: "Apotheka Reserve",
    category: "first-aid",
    subtitle: "42 pieces · Canvas roll",
    description:
      "The essentials, chosen with care. Antiseptic wipes, assorted bandages, gauze, tape, scissors, and a laminated guide — housed in a waxed canvas roll.",
    price: 12500,
    image:
      "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 19,
    activeIngredients: [],
    usage: "Keep in a cool, dry place. Check expiry dates every 6 months.",
    warnings: ["For minor injuries only. Seek medical care for serious wounds."],
    tags: ["emergency", "gift"],
    rating: 4.9,
    reviewCount: 87,
    featured: true,
  },
  {
    id: "p-008",
    slug: "baby-balm",
    name: "Gentle Baby Balm",
    brand: "Little Apotheka",
    category: "mother-baby",
    subtitle: "Calendula + shea · 60g",
    description:
      "For cheeks, elbows, and everywhere in between. Pediatrician-approved, fragrance-free, made from organic botanicals.",
    price: 2400,
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 92,
    activeIngredients: [
      { name: "Calendula extract", amount: "5%" },
      { name: "Organic shea butter", amount: "30%" },
    ],
    usage: "Apply as needed to clean, dry skin.",
    warnings: ["External use only. Avoid eyes."],
    tags: ["baby", "natural"],
    rating: 4.9,
    reviewCount: 341,
  },
  {
    id: "p-009",
    slug: "prenatal-multi",
    name: "Prenatal Multi",
    brand: "Apotheka Reserve",
    category: "mother-baby",
    subtitle: "90 softgels · 30-day supply",
    description:
      "Methylated folate, gentle iron, choline, and omega-3s. Everything you need, nothing you don't.",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 64,
    activeIngredients: [
      { name: "Methylfolate", amount: "800mcg" },
      { name: "Iron bisglycinate", amount: "18mg" },
      { name: "DHA", amount: "300mg" },
    ],
    usage: "3 softgels daily with food.",
    warnings: ["Consult your physician before use."],
    tags: ["prenatal", "supplement"],
    rating: 4.8,
    reviewCount: 218,
  },
  {
    id: "p-010",
    slug: "oral-care-set",
    name: "Ritual Oral Care Set",
    brand: "Apotheka Reserve",
    category: "personal-care",
    subtitle: "Brush, paste, floss, rinse",
    description:
      "A complete ritual. Charcoal-bristle brush, nano-hydroxyapatite paste, silk floss, alcohol-free rinse.",
    price: 5800,
    compareAtPrice: 7200,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 43,
    activeIngredients: [{ name: "Nano-hydroxyapatite", amount: "10%" }],
    usage: "Brush twice daily. Floss nightly. Rinse as needed.",
    warnings: [],
    tags: ["oral-care", "set"],
    rating: 4.7,
    reviewCount: 156,
  },
  {
    id: "p-011",
    slug: "thermometer-digital",
    name: "Digital Thermometer",
    brand: "Clinical",
    category: "first-aid",
    subtitle: "Infrared forehead · Instant read",
    description:
      "Hospital-grade accuracy in 1 second. Silent mode for sleeping little ones. Stores 32 readings.",
    price: 7500,
    image:
      "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 28,
    activeIngredients: [],
    usage: "Point 3–5cm from forehead. Press scan.",
    warnings: ["Not a substitute for medical diagnosis."],
    tags: ["device", "family"],
    rating: 4.8,
    reviewCount: 429,
  },
  {
    id: "p-012",
    slug: "sleep-tincture",
    name: "Nightshift Tincture",
    brand: "Apotheka Reserve",
    category: "wellness",
    subtitle: "Ashwagandha + L-theanine · 30ml",
    description:
      "For the nights when your mind won't quiet. A botanical blend, dropped under the tongue.",
    price: 4200,
    image:
      "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=800&auto=format&fit=crop",
    requiresPrescription: false,
    inStock: true,
    stockCount: 52,
    activeIngredients: [
      { name: "KSM-66 Ashwagandha", amount: "300mg" },
      { name: "L-theanine", amount: "200mg" },
    ],
    usage: "1 full dropper 30 minutes before bed.",
    warnings: ["Do not combine with sedatives.", "Not for use during pregnancy."],
    tags: ["sleep", "botanical", "bestseller"],
    rating: 4.7,
    reviewCount: 376,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export function formatPrice(price: number) {
  // Price in NGN (Naira) — your client is likely NG-based, adjust as needed
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(price);
}
