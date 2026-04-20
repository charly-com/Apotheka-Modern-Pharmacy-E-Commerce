export type Category = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  subtitle: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  images?: string[];
  requiresPrescription: boolean;
  inStock: boolean;
  stockCount: number;
  activeIngredients: { name: string; amount: string }[];
  usage: string;
  warnings: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  featured?: boolean;
};

export type CartItem = {
  productId: string;
  quantity: number;
};
