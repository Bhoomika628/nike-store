import  { Product } from '../types/product';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  selectedColors: string[];
  onAddToCart: (product: Product, selectedColor?: string) => void;
}

export default function ProductGrid({ products, selectedColors, onAddToCart }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product}
          selectedColor={selectedColors.length > 0 ? selectedColors[0] : undefined}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
 