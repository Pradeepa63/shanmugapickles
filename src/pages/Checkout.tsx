import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/context/UserContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { cart, totalPrice, clearCart } = useCart();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add items to your cart before checking out.",
        variant: "destructive",
      });
      return;
    }
    
    if (!user) {
      toast({
        title: "Not logged in",
        description: "Please log in to complete your order.",
        variant: "destructive",
      });
      return;
    }
    
    try {
      setLoading(true);
      
      // Create the order
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zip_code: formData.zipCode,
          payment_method: paymentMethod,
          order_total: totalPrice,
          status: 'pending'
        })
        .select('id')
        .single();
      
      if (orderError) throw orderError;
      
      // Create order items
      const orderItems = cart.map(item => ({
        order_id: orderData.id,
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      }));
      
      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);
      
      if (itemsError) throw itemsError;
      
      // Process payment if not COD
      if (paymentMethod !== "cod") {
        // Implementation for online payment processing would go here
        // This is a placeholder for future payment gateway integration
      }
      
      // Clear the cart after successful order
      clearCart();
      
      toast({
        title: "Order placed successfully",
        description: "Your order has been placed. Thank you for shopping with us!",
      });
      
      navigate("/");
    } catch (error) {
      console.error("Error placing order:", error);
      toast({
        title: "Error",
        description: "Failed to place your order. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/cart");
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', orderId);
      
      if (error) throw error;
    } catch (error) {
      console.error("Error updating order status:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="heading-lg text-pickle-800 mb-8">Checkout</h1>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="heading-md text-pickle-700 mb-4">Contact Information</h2>
              <Input
                type="text"
                name="firstName"
                placeholder="First Name"
                className="mb-4"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
              <Input
                type="text"
                name="lastName"
                placeholder="Last Name"
                className="mb-4"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
              <Input
                type="email"
                name="email"
                placeholder="Email"
                className="mb-4"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <Input
                type="tel"
                name="phone"
                placeholder="Phone"
                className="mb-4"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>
            
            {/* Shipping Information */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="heading-md text-pickle-700 mb-4">Shipping Information</h2>
              <Input
                type="text"
                name="address"
                placeholder="Address"
                className="mb-4"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
              <Input
                type="text"
                name="city"
                placeholder="City"
                className="mb-4"
                value={formData.city}
                onChange={handleInputChange}
                required
              />
              <Input
                type="text"
                name="state"
                placeholder="State"
                className="mb-4"
                value={formData.state}
                onChange={handleInputChange}
                required
              />
              <Input
                type="text"
                name="zipCode"
                placeholder="Zip Code"
                className="mb-4"
                value={formData.zipCode}
                onChange={handleInputChange}
                required
              />
            </div>
            
            {/* Payment Information */}
            <div className="bg-white rounded-lg shadow-md p-6 md:col-span-2">
              <h2 className="heading-md text-pickle-700 mb-4">Payment Information</h2>
              <div className="flex items-center mb-4">
                <Input
                  type="radio"
                  id="cod"
                  name="paymentMethod"
                  value="cod"
                  className="mr-2"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <label htmlFor="cod" className="text-pickle-600">Cash on Delivery</label>
              </div>
              {/* Add other payment methods here */}
            </div>
            
            {/* Actions */}
            <div className="md:col-span-2 flex justify-between">
              <Button variant="outline" onClick={handleCancel}>Cancel</Button>
              <Button type="submit" disabled={loading}>
                {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                Place Order
              </Button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
