
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useCartContext } from "@/context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import CartSummary from "@/components/cart/CartSummary";

const Checkout = () => {
  const { cart, clearCart } = useCartContext();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    paymentMethod: "card"
  });

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call for order processing
    setTimeout(() => {
      toast.success("Order placed successfully!");
      clearCart();
      navigate("/");
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="heading-lg text-pickle-800 mb-6">Checkout</h1>
          
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <h2 className="heading-md text-pickle-800 mb-3">Your cart is empty</h2>
              <p className="text-pickle-600 mb-6">
                You don't have any items in your cart yet.
              </p>
              <button 
                onClick={() => navigate("/products")}
                className="btn-primary"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6">
                  {/* Contact Information */}
                  <div className="mb-8">
                    <h2 className="font-display text-xl font-medium text-pickle-800 mb-4">
                      Contact Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-pickle-700 mb-1">
                          First Name*
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className="w-full p-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-pickle-700 mb-1">
                          Last Name*
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className="w-full p-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-pickle-700 mb-1">
                          Email*
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full p-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-pickle-700 mb-1">
                          Phone Number*
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full p-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Shipping Address */}
                  <div className="mb-8">
                    <h2 className="font-display text-xl font-medium text-pickle-800 mb-4">
                      Shipping Address
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label htmlFor="address" className="block text-pickle-700 mb-1">
                          Address*
                        </label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          required
                          className="w-full p-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label htmlFor="city" className="block text-pickle-700 mb-1">
                            City*
                          </label>
                          <input
                            type="text"
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            required
                            className="w-full p-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                          />
                        </div>
                        <div>
                          <label htmlFor="state" className="block text-pickle-700 mb-1">
                            State*
                          </label>
                          <input
                            type="text"
                            id="state"
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            required
                            className="w-full p-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                          />
                        </div>
                        <div>
                          <label htmlFor="zipCode" className="block text-pickle-700 mb-1">
                            ZIP Code*
                          </label>
                          <input
                            type="text"
                            id="zipCode"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleChange}
                            required
                            className="w-full p-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Payment Method */}
                  <div className="mb-8">
                    <h2 className="font-display text-xl font-medium text-pickle-800 mb-4">
                      Payment Method
                    </h2>
                    <div className="space-y-3">
                      <label className="flex items-center p-3 border border-cream-300 rounded-md cursor-pointer">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={formData.paymentMethod === "card"}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        <span className="text-pickle-800">Credit/Debit Card</span>
                      </label>
                      <label className="flex items-center p-3 border border-cream-300 rounded-md cursor-pointer">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="paypal"
                          checked={formData.paymentMethod === "paypal"}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        <span className="text-pickle-800">PayPal</span>
                      </label>
                      <label className="flex items-center p-3 border border-cream-300 rounded-md cursor-pointer">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cod"
                          checked={formData.paymentMethod === "cod"}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        <span className="text-pickle-800">Cash on Delivery</span>
                      </label>
                    </div>
                  </div>
                  
                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Processing...
                      </>
                    ) : (
                      "Complete Order"
                    )}
                  </button>
                </form>
              </div>
              
              {/* Order Summary */}
              <div>
                <CartSummary showCheckoutButton={false} />
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Checkout;
