import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/context/UserContext";
import { useCartContext } from "@/context/CartContext";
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
  const { cart, clearCart } = useCartContext();
  const { toast } = useToast();
  
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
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
      
      if (paymentMethod !== "cod") {
       handleOnlinePayment();
      }
      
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

  const handleOnlinePayment = async () => {
    try {
      const response = await fetch("/supabase/functions/create-razorpay-order/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: totalPrice * 100, currency: "INR" }), // Razorpay accepts amount in paisa
      });
  
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
  
      const options = {
        key: "rzp_live_jTgfBBLTMsGEcf",
        amount: data.amount,
        currency: "INR",
        name: "Pickle Shop",
        description: "Order Payment",
        order_id: data.id,
        handler: async (response: any) => {
          alert("Payment Successful! " + response.razorpay_payment_id);
          // Order status update logic here
        },
        prefill: { name: formData.firstName, email: formData.email, contact: formData.phone },
        theme: { color: "#3399cc" },
      };
  
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Error in Razorpay:", error);
    }
  };
  



  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="heading-lg text-pickle-800 mb-8">Checkout</h1>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

  <div className="bg-white rounded-lg shadow-md p-6 md:col-span-2">
    <h2 className="heading-md text-pickle-700 mb-4">Payment Information</h2>
    <select
      name="paymentMethod"
      value={paymentMethod}
      onChange={(e) => setPaymentMethod(e.target.value)}
      className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pickle-500"
    >
      <option value="cod">Cash on Delivery</option>
      <option value="online">Online Payment</option>
    </select>
  </div>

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
