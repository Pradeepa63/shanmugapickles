import { Link } from "react-router-dom";
import { useCartContext } from "../../context/CartContext";

interface CartSummaryProps {
  showCheckoutButton?: boolean;
}

const CartSummary = ({ showCheckoutButton = true }: CartSummaryProps) => {
  const { cart } = useCartContext();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shippingEstimate = 0; // 🚀 Always Free Shipping
  const orderTotal = subtotal + shippingEstimate; // ✅ Remove tax

  return (
    <div className="bg-cream-50 rounded-lg p-6 border border-cream-200 animate-fade-in">
      <h2 className="font-display text-xl font-medium mb-4 text-pickle-700">Order Summary</h2>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-pickle-600">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-pickle-600">
          <span>Shipping estimate</span>
          <span className="text-green-600">Free</span> {/* ✅ Always free */}
        </div>

        <div className="border-t border-cream-200 pt-3 flex justify-between font-medium text-pickle-800">
          <span>Order total</span>
          <span>₹{orderTotal.toFixed(2)}</span>
        </div>
      </div>

      {showCheckoutButton && (
        <Link
          to="/checkout"
          className={`w-full btn-primary text-center block ${
            cart.length === 0 ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          Proceed to Checkout
        </Link>
      )}
    </div>
  );
};

export default CartSummary;
