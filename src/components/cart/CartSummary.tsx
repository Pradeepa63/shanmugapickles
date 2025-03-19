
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
  
  const shippingEstimate = subtotal > 50 ? 0 : 5.99;
  const taxEstimate = subtotal * 0.08; // 8% tax rate
  const orderTotal = subtotal + shippingEstimate + taxEstimate;

  return (
    <div className="bg-cream-50 rounded-lg p-6 border border-cream-200 animate-fade-in">
      <h2 className="font-display text-xl font-medium mb-4 text-pickle-700">Order Summary</h2>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-pickle-600">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-pickle-600">
          <span>Shipping estimate</span>
          <span>
            {shippingEstimate === 0 ? (
              <span className="text-green-600">Free</span>
            ) : (
              `$${shippingEstimate.toFixed(2)}`
            )}
          </span>
        </div>
        
        <div className="flex justify-between text-pickle-600">
          <span>Tax estimate</span>
          <span>${taxEstimate.toFixed(2)}</span>
        </div>
        
        <div className="border-t border-cream-200 pt-3 flex justify-between font-medium text-pickle-800">
          <span>Order total</span>
          <span>${orderTotal.toFixed(2)}</span>
        </div>
      </div>
      
      {subtotal < 50 && (
        <div className="bg-white p-4 rounded-md border border-cream-200 mb-6">
          <p className="text-sm text-pickle-600">
            Add <span className="font-medium text-pickle-800">${(50 - subtotal).toFixed(2)}</span> more to qualify for free shipping!
          </p>
          <div className="w-full h-2 bg-cream-200 rounded-full mt-2">
            <div
              className="h-2 bg-pickle-500 rounded-full"
              style={{ width: `${(subtotal / 50) * 100}%` }}
            ></div>
          </div>
        </div>
      )}
      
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
