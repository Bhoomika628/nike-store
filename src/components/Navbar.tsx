import  { Search, ShoppingCart, User, Menu } from 'lucide-react';

interface NavbarProps {
  onMenuClick: () => void;
  cartItemCount: number;
  cartTotal: number;
  onCartClick: () => void;
}

export default function Navbar({ onMenuClick, cartItemCount, cartTotal, onCartClick }: NavbarProps) {
  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-12">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              
            </div>
            <span className="text-xl font-bold text-gray-900">E-Comm</span>
          </div>
          
          <div className="hidden lg:flex items-center space-x-24 mr-24">
            <a href="#" className="text-gray-900 hover:text-blue-500 font-medium">HOME</a>
            <a href="#" className="text-gray-500 hover:text-blue-500">BAGS</a>
            <a href="#" className="text-gray-500 hover:text-blue-500">SNEAKERS</a>
            <a href="#" className="text-gray-500 hover:text-blue-500">BELT</a>
            <a href="#" className="text-gray-500 hover:text-blue-500">CONTACT</a>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-md hover:bg-gray-100">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 rounded-md hover:bg-gray-100">
            <User className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={onCartClick}
            className="p-2 rounded-md hover:bg-gray-100 relative"
          >
            <ShoppingCart className="w-5 h-5 text-gray-600" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </button>
                   <span className="text-gray-600 text-sm">${(cartTotal || 0).toFixed(2)}</span> 
        </div>
      </div>
    </nav>
  );
}
 