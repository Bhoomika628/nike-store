import  { useState, useCallback } from 'react';
import { CartItem, Cart } from '../types/cart';
import { Product } from '../types/product';

export function useCart() {
  const [cart, setCart] = useState<Cart>({
    items: [],
    total: 0,
    itemCount: 0
  });

  const calculateTotal = useCallback((items: CartItem[]) => {
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    return { total, itemCount };
  }, []);

  const addToCart = useCallback((product: Product, selectedColor?: string) => {
    setCart(prev => {
      const existingItem = prev.items.find(
        item => item.productId === product.id && item.selectedColor === selectedColor
      );

      let newItems: CartItem[];
      if (existingItem) {
        newItems = prev.items.map(item =>
          item.id === existingItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        const newItem: CartItem = {
          id: `${product.id}-${selectedColor || 'default'}-${Date.now()}`,
          productId: product.id,
          name: product.name,
          price: product.discountPrice || product.price,
          quantity: 1,
          imageUrl: product.imageUrl,
          selectedColor
        };
        newItems = [...prev.items, newItem];
      }

      const { total, itemCount } = calculateTotal(newItems);
      return { items: newItems, total, itemCount };
    });
  }, [calculateTotal]);

  const removeFromCart = useCallback((itemId: string) => {
    setCart(prev => {
      const newItems = prev.items.filter(item => item.id !== itemId);
      const { total, itemCount } = calculateTotal(newItems);
      return { items: newItems, total, itemCount };
    });
  }, [calculateTotal]);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCart(prev => {
      const newItems = prev.items.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      );
      const { total, itemCount } = calculateTotal(newItems);
      return { items: newItems, total, itemCount };
    });
  }, [calculateTotal, removeFromCart]);

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity
  };
}
 