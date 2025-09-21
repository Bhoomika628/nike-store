export  interface Product {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  discountPercent?: number;
  ratingValue: number;
  ratingCount: number;
  isHot: boolean;
  colors: string[];
  category: string;
  imageUrl: string;
}

export interface FilterState {
  categories: string[];
  colors: string[];
  priceRange: [number, number];
  rating: number;
}

export interface SortOption {
  label: string;
  value: string;
  field: keyof Product;
  order: 'asc' | 'desc';
}
 