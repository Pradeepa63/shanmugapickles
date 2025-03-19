
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  ChevronLeft, 
  CreditCard, 
  CheckCircle, 
  Lock, 
  Info, 
  ChevronsUpDown, 
  Truck 
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import CartSummary from "../components/cart/CartSummary";
import { useCartContext } from "../context/CartContext";
import { toast } from "sonner";

const Checkout = () => {
  const { cart, clearCart } = useCartContext();
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "India",
    sameShipping: true,
    shippingMethod: "standard",
    paymentMethod: "card"
  });
  
  // Validation state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [activeSection, setActiveSection] = useState<'contact' | 'shipping' | 'payment'>('contact');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  
  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0 && !orderPlaced) {
      navigate("/cart");
      toast.info("Your cart is empty");
    }
  }, [cart, navigate, orderPlaced]);
  
  // Generate random order number
  useEffect(() => {
    setOrderNumber(`PJ${Math.floor(10000 + Math.random() * 90000)}`);
  }, []);
  
  // Validate form on data change
  useEffect(() => {
    validateForm();
  }, [formData]);
  
  // Validate the form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    let isValid = true;
    
    // Contact validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
      isValid = false;
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
      isValid = false;
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Email format is invalid";
      isValid = false;
    }
    
    // Shipping validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
      isValid = false;
    }
    
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
      isValid = false;
    }
    
    if (!formData.state.trim()) {
      newErrors.state = "State is required";
      isValid = false;
    }
    
    if (!formData.zip.trim()) {
      newErrors.zip = "ZIP code is required";
      isValid = false;
    }
    
    setErrors(newErrors);
    setIsFormValid(isValid);
  };
  
  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };
  
  // Handle shipping method selection
  const handleShippingMethodChange = (method: string) => {
    setFormData(prev => ({ ...prev, shippingMethod: method }));
  };
  
  // Handle payment method selection
  const handlePaymentMethodChange = (method: string) => {
    setFormData(prev => ({ ...prev, paymentMethod: method }));
  };
  
  // Place order
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFormValid) {
      // Show error toast
      toast.error("Please fill in all required fields");
      return;
    }
    
    // Place order logic would go here
    // For now, we'll just simulate a successful order
    
    // Show loading toast
    const loadingToast = toast.loading("Processing your order...");
    
    // Simulate API call
    setTimeout(() => {
      // Clear the loading toast
      toast.dismiss(loadingToast);
      
      // Show success toast
      toast.success("Order placed successfully!");
      
      // Update state
      setOrderPlaced(true);
      clearCart();
    }, 2000);
  };
  
  // Continue to next section
  const handleContinue = (section: 'contact' | 'shipping' | 'payment') => {
    setActiveSection(section);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="mb-6">
            <nav className="flex items-center text-sm text-pickle-600">
              <Link to="/" className="hover:text-pickle-800 transition-colors">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link to="/cart" className="hover:text-pickle-800 transition-colors">
                Cart
              </Link>
              <span className="mx-2">/</span>
              <span className="text-pickle-800">Checkout</span>
            </nav>
          </div>
          
          <h1 className="heading-lg text-pickle-800 mb-8">Checkout</h1>
          
          {orderPlaced ? (
            <div className="max-w-2xl mx-auto text-center py-12 animate-fade-in">
              <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100">
                <CheckCircle size={40} className="text-green-600" />
              </div>
              <h2 className="heading-md text-pickle-800 mb-3">Order Placed Successfully!</h2>
              <p className="text-pickle-600 mb-2">
                Thank you for your order. We've received your payment and will process your shipment soon.
              </p>
              <p className="text-pickle-800 font-medium mb-6">
                Your order number: <span className="font-semibold">{orderNumber}</span>
              </p>
              <p className="text-pickle-600 mb-8">
                A confirmation email has been sent to {formData.email}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/order-tracking" className="btn-primary">
                  Track Your Order
                </Link>
                <Link to="/products" className="btn-outline">
                  Continue Shopping
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2">
                <form onSubmit={handlePlaceOrder}>
                  {/* Contact Information Section */}
                  <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
                    <div 
                      className="flex items-center justify-between p-6 cursor-pointer bg-cream-50"
                      onClick={() => setActiveSection('contact')}
                    >
                      <h2 className="text-xl font-display font-medium text-pickle-800 flex items-center">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-pickle-500 text-white mr-3 text-sm">
                          1
                        </span>
                        Contact Information
                      </h2>
                      <ChevronsUpDown size={20} className="text-pickle-600" />
                    </div>
                    
                    {activeSection === 'contact' && (
                      <div className="p-6 animate-fade-up">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <label className="block text-pickle-700 mb-1">
                              First Name *
                            </label>
                            <input
                              type="text"
                              name="firstName"
                              value={formData.firstName}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500 ${
                                errors.firstName ? "border-red-300" : "border-cream-300"
                              }`}
                            />
                            {errors.firstName && (
                              <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                            )}
                          </div>
                          <div>
                            <label className="block text-pickle-700 mb-1">
                              Last Name *
                            </label>
                            <input
                              type="text"
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500 ${
                                errors.lastName ? "border-red-300" : "border-cream-300"
                              }`}
                            />
                            {errors.lastName && (
                              <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          <div>
                            <label className="block text-pickle-700 mb-1">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500 ${
                                errors.email ? "border-red-300" : "border-cream-300"
                              }`}
                            />
                            {errors.email && (
                              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                          </div>
                          <div>
                            <label className="block text-pickle-700 mb-1">
                              Phone Number (Optional)
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="w-full px-4 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                            />
                          </div>
                        </div>
                        
                        <button
                          type="button"
                          onClick={() => handleContinue('shipping')}
                          className="btn-primary"
                        >
                          Continue to Shipping
                        </button>
                      </div>
                    )}
                  </div>
                  
                  {/* Shipping Information Section */}
                  <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
                    <div 
                      className="flex items-center justify-between p-6 cursor-pointer bg-cream-50"
                      onClick={() => setActiveSection('shipping')}
                    >
                      <h2 className="text-xl font-display font-medium text-pickle-800 flex items-center">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-pickle-500 text-white mr-3 text-sm">
                          2
                        </span>
                        Shipping Information
                      </h2>
                      <ChevronsUpDown size={20} className="text-pickle-600" />
                    </div>
                    
                    {activeSection === 'shipping' && (
                      <div className="p-6 animate-fade-up">
                        <div className="mb-4">
                          <label className="block text-pickle-700 mb-1">
                            Street Address *
                          </label>
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500 ${
                              errors.address ? "border-red-300" : "border-cream-300"
                            }`}
                          />
                          {errors.address && (
                            <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <label className="block text-pickle-700 mb-1">
                              City *
                            </label>
                            <input
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500 ${
                                errors.city ? "border-red-300" : "border-cream-300"
                              }`}
                            />
                            {errors.city && (
                              <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                            )}
                          </div>
                          <div>
                            <label className="block text-pickle-700 mb-1">
                              State/Province *
                            </label>
                            <input
                              type="text"
                              name="state"
                              value={formData.state}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500 ${
                                errors.state ? "border-red-300" : "border-cream-300"
                              }`}
                            />
                            {errors.state && (
                              <p className="text-red-500 text-sm mt-1">{errors.state}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          <div>
                            <label className="block text-pickle-700 mb-1">
                              ZIP/Postal Code *
                            </label>
                            <input
                              type="text"
                              name="zip"
                              value={formData.zip}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500 ${
                                errors.zip ? "border-red-300" : "border-cream-300"
                              }`}
                            />
                            {errors.zip && (
                              <p className="text-red-500 text-sm mt-1">{errors.zip}</p>
                            )}
                          </div>
                          <div>
                            <label className="block text-pickle-700 mb-1">
                              Country *
                            </label>
                            <select
                              name="country"
                              value={formData.country}
                              onChange={handleInputChange}
                              className="w-full px-4 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                            >
                              <option value="India">India</option>
                              <option value="USA">United States</option>
                              <option value="Canada">Canada</option>
                              <option value="UK">United Kingdom</option>
                              <option value="Australia">Australia</option>
                            </select>
                          </div>
                        </div>
                        
                        <div className="mb-6">
                          <h3 className="font-medium text-pickle-800 mb-3">Shipping Method</h3>
                          <div className="space-y-3">
                            <label className="flex items-start p-3 border border-cream-300 rounded-md cursor-pointer hover:bg-cream-50 transition-colors">
                              <input
                                type="radio"
                                name="shippingMethod"
                                checked={formData.shippingMethod === 'standard'}
                                onChange={() => handleShippingMethodChange('standard')}
                                className="mt-1"
                              />
                              <div className="ml-3">
                                <div className="flex justify-between w-full">
                                  <span className="font-medium text-pickle-800">Standard Shipping</span>
                                  <span className="font-medium text-pickle-800">$5.99</span>
                                </div>
                                <p className="text-sm text-pickle-600">
                                  Delivery in 5-7 business days
                                </p>
                              </div>
                            </label>
                            
                            <label className="flex items-start p-3 border border-cream-300 rounded-md cursor-pointer hover:bg-cream-50 transition-colors">
                              <input
                                type="radio"
                                name="shippingMethod"
                                checked={formData.shippingMethod === 'express'}
                                onChange={() => handleShippingMethodChange('express')}
                                className="mt-1"
                              />
                              <div className="ml-3">
                                <div className="flex justify-between w-full">
                                  <span className="font-medium text-pickle-800">Express Shipping</span>
                                  <span className="font-medium text-pickle-800">$12.99</span>
                                </div>
                                <p className="text-sm text-pickle-600">
                                  Delivery in 2-3 business days
                                </p>
                              </div>
                            </label>
                          </div>
                        </div>
                        
                        <button
                          type="button"
                          onClick={() => handleContinue('payment')}
                          className="btn-primary"
                        >
                          Continue to Payment
                        </button>
                      </div>
                    )}
                  </div>
                  
                  {/* Payment Information Section */}
                  <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
                    <div 
                      className="flex items-center justify-between p-6 cursor-pointer bg-cream-50"
                      onClick={() => setActiveSection('payment')}
                    >
                      <h2 className="text-xl font-display font-medium text-pickle-800 flex items-center">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-pickle-500 text-white mr-3 text-sm">
                          3
                        </span>
                        Payment Information
                      </h2>
                      <ChevronsUpDown size={20} className="text-pickle-600" />
                    </div>
                    
                    {activeSection === 'payment' && (
                      <div className="p-6 animate-fade-up">
                        <div className="flex items-center gap-2 mb-6">
                          <Lock size={16} className="text-pickle-600" />
                          <p className="text-sm text-pickle-600">
                            Your payment information is encrypted and secure
                          </p>
                        </div>
                        
                        <h3 className="font-medium text-pickle-800 mb-3">Payment Method</h3>
                        <div className="space-y-3 mb-6">
                          <label className="flex items-start p-3 border border-cream-300 rounded-md cursor-pointer hover:bg-cream-50 transition-colors">
                            <input
                              type="radio"
                              name="paymentMethod"
                              checked={formData.paymentMethod === 'card'}
                              onChange={() => handlePaymentMethodChange('card')}
                              className="mt-1"
                            />
                            <div className="ml-3 flex-grow">
                              <div className="flex justify-between w-full items-center">
                                <span className="font-medium text-pickle-800">Credit/Debit Card</span>
                                <div className="flex gap-1">
                                  <div className="w-8 h-5 bg-blue-500 rounded"></div>
                                  <div className="w-8 h-5 bg-red-500 rounded"></div>
                                  <div className="w-8 h-5 bg-yellow-500 rounded"></div>
                                </div>
                              </div>
                            </div>
                          </label>
                          
                          <label className="flex items-start p-3 border border-cream-300 rounded-md cursor-pointer hover:bg-cream-50 transition-colors opacity-50">
                            <input
                              type="radio"
                              name="paymentMethod"
                              checked={formData.paymentMethod === 'upi'}
                              onChange={() => handlePaymentMethodChange('upi')}
                              className="mt-1"
                              disabled
                            />
                            <div className="ml-3 flex-grow">
                              <div className="flex justify-between w-full items-center">
                                <span className="font-medium text-pickle-800">UPI</span>
                                <div className="text-xs text-pickle-500 bg-cream-100 px-2 py-1 rounded">
                                  Coming Soon
                                </div>
                              </div>
                            </div>
                          </label>
                          
                          <label className="flex items-start p-3 border border-cream-300 rounded-md cursor-pointer hover:bg-cream-50 transition-colors opacity-50">
                            <input
                              type="radio"
                              name="paymentMethod"
                              checked={formData.paymentMethod === 'cod'}
                              onChange={() => handlePaymentMethodChange('cod')}
                              className="mt-1"
                              disabled
                            />
                            <div className="ml-3 flex-grow">
                              <div className="flex justify-between w-full items-center">
                                <span className="font-medium text-pickle-800">Cash on Delivery</span>
                                <div className="text-xs text-pickle-500 bg-cream-100 px-2 py-1 rounded">
                                  Coming Soon
                                </div>
                              </div>
                            </div>
                          </label>
                        </div>
                        
                        {formData.paymentMethod === 'card' && (
                          <div className="p-4 border border-cream-300 rounded-md bg-cream-50 mb-6">
                            <div className="flex items-center mb-4">
                              <CreditCard size={20} className="text-pickle-600 mr-2" />
                              <h4 className="font-medium text-pickle-800">Card Details</h4>
                            </div>
                            
                            <div className="mb-4">
                              <label className="block text-pickle-700 mb-1">
                                Card Number *
                              </label>
                              <input
                                type="text"
                                placeholder="**** **** **** ****"
                                className="w-full px-4 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                              />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 mb-4">
                              <div>
                                <label className="block text-pickle-700 mb-1">
                                  Expiry Date *
                                </label>
                                <input
                                  type="text"
                                  placeholder="MM/YY"
                                  className="w-full px-4 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                                />
                              </div>
                              <div>
                                <label className="block text-pickle-700 mb-1">
                                  CVC *
                                </label>
                                <input
                                  type="text"
                                  placeholder="***"
                                  className="w-full px-4 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                                />
                              </div>
                            </div>
                            
                            <div>
                              <label className="block text-pickle-700 mb-1">
                                Name on Card *
                              </label>
                              <input
                                type="text"
                                className="w-full px-4 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                              />
                            </div>
                          </div>
                        )}
                        
                        <div className="flex items-start mb-6">
                          <input
                            type="checkbox"
                            id="terms"
                            className="mt-1"
                            required
                          />
                          <label htmlFor="terms" className="ml-2 text-sm text-pickle-600">
                            I agree to the <Link to="/terms" className="text-pickle-700 underline">Terms of Service</Link> and 
                            <Link to="/privacy" className="text-pickle-700 underline"> Privacy Policy</Link>
                          </label>
                        </div>
                        
                        <button
                          type="submit"
                          className="w-full btn-primary flex items-center justify-center gap-2"
                        >
                          <Lock size={16} />
                          Place Order
                        </button>
                      </div>
                    )}
                  </div>
                </form>
              </div>
              
              {/* Order Summary */}
              <div>
                <CartSummary showCheckoutButton={false} />
                
                <div className="mt-6 p-6 bg-cream-50 rounded-lg border border-cream-200">
                  <div className="flex items-start gap-3 mb-4">
                    <Truck size={20} className="text-pickle-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-pickle-800 mb-1">Shipping Information</h3>
                      <p className="text-sm text-pickle-600">
                        All orders are processed and shipped within 24-48 hours during business days.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Info size={20} className="text-pickle-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-pickle-800 mb-1">Need Help?</h3>
                      <p className="text-sm text-pickle-600 mb-1">
                        Email us at <a href="mailto:support@picklejar.com" className="text-pickle-700">support@picklejar.com</a>
                      </p>
                      <p className="text-sm text-pickle-600">
                        Call us at <a href="tel:+91-1234567890" className="text-pickle-700">+91-1234567890</a>
                      </p>
                    </div>
                  </div>
                </div>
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
