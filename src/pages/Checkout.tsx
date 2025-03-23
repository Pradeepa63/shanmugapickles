
import { useState, useEffect } from "react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

declare global {
  interface Window {
    Razorpay: any;
  }
}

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
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [razorpayOrderId, setRazorpayOrderId] = useState("");
  const [razorpaySDKReady, setRazorpaySDKReady] = useState(false);

  useEffect(() => {
    // Check if Razorpay SDK is loaded
    const checkRazorpaySDK = () => {
      if (window.Razorpay) {
        setRazorpaySDKReady(true);
        console.log("Razorpay SDK is loaded");
      } else {
        console.log("Razorpay SDK not loaded, checking again in 1 second");
        setTimeout(checkRazorpaySDK, 1000);
      }
    };
    
    checkRazorpaySDK();
    
    // Initialize user data if available
    if (user) {
      // Prefill email if available
      if (user.email) {
        setFormData(prev => ({ ...prev, email: user.email }));
      }
    }
  }, [user]);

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
      
      if (paymentMethod === "online") {
        await handleOnlinePayment(orderData.id);
      } else {
        // For COD, we can complete the checkout immediately
        clearCart();
        
        toast({
          title: "Order placed successfully",
          description: "Your order has been placed. Thank you for shopping with us!",
        });
        
        navigate("/");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      toast({
        title: "Error",
        description: "Failed to place your order. Please try again.",
        variant: "destructive",
      });
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/cart");
  };

  const handleOnlinePayment = async (orderId: string) => {
    try {
      setPaymentProcessing(true);
      
      // Create Razorpay order
      const response = await fetch("https://jkpxlsmrqskyulndjcoc.supabase.co/functions/v1/create-razorpay-order", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY}`, 
        },
        body: JSON.stringify({ 
          amount: totalPrice * 100, // Razorpay amount in paise
          currency: "INR",
          receipt: orderId
        }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create Razorpay order");
      }
      
      const data = await response.json();
      setRazorpayOrderId(data.id);
      
      console.log("Razorpay order created:", data);
      console.log("Razorpay SDK ready:", razorpaySDKReady);
      console.log("Window.Razorpay:", window.Razorpay);
      
      // Initialize Razorpay
      if (window.Razorpay) {
        const options = {
          key: data.key, // Use the key from the response
          amount: data.amount,
          currency: data.currency,
          name: "Pickle Shop",
          description: "Order Payment",
          order_id: data.id,
          handler: function(response: any) {
            handlePaymentSuccess(response, orderId);
          },
          prefill: {
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            contact: formData.phone
          },
          notes: {
            order_id: orderId
          },
          theme: {
            color: "#4AA36C" // Use our pickle green color
          }
        };
        
        console.log("Creating Razorpay instance with options:", options);
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function(response: any) {
          handlePaymentFailure(response, orderId);
        });
        
        console.log("Opening Razorpay payment window");
        rzp.open();
        setLoading(false);
      } else {
        console.error("Razorpay SDK not found in window object");
        throw new Error("Razorpay SDK not loaded");
      }
    } catch (error) {
      console.error("Razorpay error:", error);
      toast({
        title: "Payment Error",
        description: "There was an error initiating payment. Please try again.",
        variant: "destructive",
      });
      setLoading(false);
      setPaymentProcessing(false);
    }
  };

  const handlePaymentSuccess = async (response: any, orderId: string) => {
    try {
      setPaymentProcessing(true);
      
      // Verify payment on server
      const verifyResponse = await fetch("https://jkpxlsmrqskyulndjcoc.supabase.co/functions/v1/verify-razorpay-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_order_id: response.razorpay_order_id,
          razorpay_signature: response.razorpay_signature,
          order_id: orderId
        }),
      });
      
      const result = await verifyResponse.json();
      
      if (result.success) {
        clearCart();
        toast({
          title: "Payment Successful",
          description: "Your order has been placed and payment received. Thank you!",
        });
        navigate("/");
      } else {
        throw new Error(result.error || "Payment verification failed");
      }
    } catch (error) {
      console.error("Payment verification error:", error);
      toast({
        title: "Payment Verification Error",
        description: "There was an error verifying your payment. Please contact support.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
      setPaymentProcessing(false);
    }
  };

  const handlePaymentFailure = async (response: any, orderId: string) => {
    console.error("Payment failed:", response);
    toast({
      title: "Payment Failed",
      description: "Your payment was not completed. You can try again or choose a different payment method.",
      variant: "destructive",
    });
    setLoading(false);
    setPaymentProcessing(false);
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
              {!razorpaySDKReady && paymentMethod === "online" && (
                <p className="text-yellow-600 mt-2">
                  Note: Payment gateway is initializing. If you encounter issues, please refresh the page.
                </p>
              )}
            </div>

            <div className="md:col-span-2 flex justify-between">
              <Button variant="outline" onClick={handleCancel} disabled={loading || paymentProcessing}>Cancel</Button>
              <Button type="submit" disabled={loading || paymentProcessing}>
                {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                {paymentProcessing ? "Processing Payment..." : "Place Order"}
              </Button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
      
      <Dialog open={paymentProcessing && !razorpayOrderId} modal>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Processing Payment</DialogTitle>
          </DialogHeader>
          <div className="flex items-center justify-center p-6">
            <Loader2 className="h-8 w-8 animate-spin text-pickle-500 mr-2" />
            <p>Please wait while we connect to the payment gateway...</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Checkout;
