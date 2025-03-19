
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, ChevronLeft, Trash2 } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import { useCartContext } from "../context/CartContext";
import { getBestSellers } from "../data/products";
import ProductCard from "../components/ui/ProductCard";

const Cart = () => {
  const { cart, clearCart } = useCartContext();
  const [suggestions, setSuggestions] = useState(getBestSellers(4));
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    // Trigger animation after component mounts
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="heading-lg text-pickle-800 mb-6">Your Cart</h1>
          
          {cart.length > 0 ? (
            <div 
              className={`grid grid-cols-1 lg:grid-cols-3 gap-8 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-display font-medium text-pickle-800">
                      Items ({cart.reduce((sum, item) => sum + item.quantity, 0)})
                    </h2>
                    <button
                      onClick={clearCart}
                      className="text-sm text-pickle-600 hover:text-pickle-800 transition-colors flex items-center gap-1"
                    >
                      <Trash2 size={16} />
                      Clear All
                    </button>
                  </div>
                  
                  <div className="divide-y divide-cream-200">
                    {cart.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-cream-200">
                    <Link
                      to="/products"
                      className="text-pickle-600 hover:text-pickle-800 transition-colors flex items-center gap-1 text-sm"
                    >
                      <ChevronLeft size={16} />
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Order Summary */}
              <div>
                <CartSummary />
              </div>
            </div>
          ) : (
            <div 
              className={`text-center py-12 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-cream-100">
                <ShoppingCart size={32} className="text-pickle-500" />
              </div>
              <h2 className="heading-md text-pickle-800 mb-3">Your cart is empty</h2>
              <p className="text-pickle-600 mb-6 max-w-md mx-auto">
                Looks like you haven't added any pickles to your cart yet. Check out our delicious selection of pickles!
              </p>
              <Link to="/products" className="btn-primary">
                Start Shopping
              </Link>
            </div>
          )}
          
          {/* Product Suggestions */}
          {cart.length === 0 && (
            <div 
              className={`mt-16 transition-all duration-500 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <h2 className="heading-md text-pickle-800 mb-6">Popular Pickles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {suggestions.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Cart;
