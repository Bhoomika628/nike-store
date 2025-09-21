import  { Star, ShoppingBag } from 'lucide-react';
import { Product } from '../types/product';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  selectedColor?: string;
  onAddToCart: (product: Product, selectedColor?: string) => void;
}

export default function ProductCard({ product, selectedColor, onAddToCart }: ProductCardProps) {
  const [selectedProductColor, setSelectedProductColor] = useState<string | undefined>(selectedColor);
  const displayPrice = product.discountPrice || product.price;
  
  const handleAddToCart = () => {
    onAddToCart(product, selectedProductColor);
  };
  
  return (
    <div className="bg-white rounded-lg p-4 relative hover:shadow-lg transition-shadow">
      <div className="relative mb-4">
        <div 
          className="aspect-square rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center"
          style={{ backgroundColor: selectedProductColor ? `${selectedProductColor}20` : 'transparent' }}
        >
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        {product.isHot && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
            HOT
          </div>
        )}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-2 right-2 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>
      </div>
      
      <div>
        <h3 className="font-medium text-gray-900 mb-2">{product.name}</h3>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.ratingValue) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="ml-2 text-xs text-gray-500">({product.ratingCount})</span>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-blue-600">
              ${displayPrice.toFixed(2)}
            </span>
            {product.discountPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          {product.discountPercent && (
            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
              -{product.discountPercent}%
            </span>
          )}
        </div>

        <div className="flex space-x-1 mb-3">
          {product.colors.map(color => (
            <button
              key={color}
              onClick={() => setSelectedProductColor(color)}
              className={`w-4 h-4 rounded-full border-2 ${
                selectedProductColor === color ? 'border-gray-700' : 'border-gray-300'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
 