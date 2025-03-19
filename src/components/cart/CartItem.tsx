
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "../../context/CartContext";
import { useCartContext } from "../../context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
  const { updateCartItemQuantity, removeFromCart } = useCartContext();

  const handleIncreaseQuantity = () => {
    updateCartItemQuantity(item.id, item.quantity + 1);
  };

  const handleDecreaseQuantity = () => {
    if (item.quantity > 1) {
      updateCartItemQuantity(item.id, item.quantity - 1);
    } else {
      removeFromCart(item.id);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="flex items-start py-4 animate-fade-in">
      {/* Product Image */}
      <div className="w-20 h-20 flex-shrink-0 bg-cream-100 rounded-md overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      
      {/* Product Details */}
      <div className="ml-4 flex-grow">
        <h3 className="font-medium text-pickle-800">{item.name}</h3>
        <p className="text-sm text-pickle-500 mb-2">{item.shortDescription}</p>
        
        <div className="flex items-center justify-between">
          {/* Quantity Controls */}
          <div className="flex items-center border border-cream-300 rounded-md">
            <button
              onClick={handleDecreaseQuantity}
              className="w-8 h-8 flex items-center justify-center text-pickle-600 hover:text-pickle-800 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus size={16} />
            </button>
            <span className="w-8 text-center text-pickle-800">{item.quantity}</span>
            <button
              onClick={handleIncreaseQuantity}
              className="w-8 h-8 flex items-center justify-center text-pickle-600 hover:text-pickle-800 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus size={16} />
            </button>
          </div>
          
          {/* Price */}
          <div className="font-medium text-pickle-800">
          ₹{(item.price * item.quantity).toFixed(2)}
          </div>
        </div>
      </div>
      
      {/* Remove Button */}
      <button
        onClick={handleRemove}
        className="ml-4 text-pickle-400 hover:text-pickle-600 transition-colors"
        aria-label="Remove item"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default CartItem;
