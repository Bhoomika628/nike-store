import  { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HeroBanner from './components/HeroBanner';
import ProductGrid from './components/ProductGrid';
import Pagination from './components/Pagination';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { products } from './data/products';
import { FilterState, SortOption } from './types/product';
import { useCart } from './hooks/useCart';

const PRODUCTS_PER_PAGE = 6;

const sortOptions: SortOption[] = [
  { label: 'Best Match', value: 'best-match', field: 'ratingValue', order: 'desc' },
  { label: 'Name A-Z', value: 'name-asc', field: 'name', order: 'asc' },
  { label: 'Price Low-High', value: 'price-asc', field: 'price', order: 'asc' },
  { label: 'Price High-Low', value: 'price-desc', field: 'price', order: 'desc' }
];

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('best-match');
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    colors: [],
    priceRange: [19, 599],
    rating: 0
  });

  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();

  const categories = useMemo(() => 
    [...new Set(products.map(p => p.category))].sort()
  , []);

  const colors = useMemo(() => 
    [...new Set(products.flatMap(p => p.colors))].sort()
  , []);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false;
      }
      if (filters.colors.length > 0 && !filters.colors.some(color => product.colors.includes(color))) {
        return false;
      }
      const price = product.discountPrice || product.price;
      if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
        return false;
      }
      if (filters.rating > 0 && product.ratingValue < filters.rating) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const sortedProducts = useMemo(() => {
    const option = sortOptions.find(opt => opt.value === sortBy);
    if (!option) return filteredProducts;

    return [...filteredProducts].sort((a, b) => {
      const aValue = a[option.field];
      const bValue = b[option.field];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return option.order === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return option.order === 'asc' ? aValue - bValue : bValue - aValue;
      }
      
      return 0;
    });
  }, [filteredProducts, sortBy]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return sortedProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
  }, [sortedProducts, currentPage]);

  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleSortChange = (newSort: string) => {
    setSortBy(newSort);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        onMenuClick={() => setSidebarOpen(true)}
        cartItemCount={cart.itemCount}
        cartTotal={cart.total}
        onCartClick={() => setCartOpen(true)}
      />
      
      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(true)}
          filters={filters}
          onFiltersChange={handleFiltersChange}
          categories={categories}
          colors={colors}
        />
        
        <main className="flex-1 p-6">
          <HeroBanner />
          
          <div className="flex items-center justify-between mb-6 ml-8">
            <div className="text-gray-600">
              <span className="font-medium">{sortedProducts.length} Items</span> · 
              <span className="ml-1">Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="ml-2 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-gray-600">Show</span>
              <span className="font-medium">6</span>
            </div>
          </div>

          <ProductGrid 
            products={paginatedProducts} 
            selectedColors={filters.colors}
            onAddToCart={addToCart}
          />
          
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </main>
      </div>
      
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />
      
      <Footer />
    </div>
  );
}
 