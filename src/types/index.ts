export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  category: string;
  images: string[];
  description: string;
  material: string;
  weight: string;
  colors: string[];
  sizes?: string[];
  isNew?: boolean;
  isTrending?: boolean;
  isSale?: boolean;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize?: string;
}

export interface WishlistItem {
  productId: string;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  count: number;
  slug: string;
}
