
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useCartContext } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartSummary from "@/components/cart/CartSummary";
import { 
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage 
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

// Define form types
interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  paymentMethod: string;
}

// Declare Razorpay global interface
declare global {
  interface Window {
    Razorpay: any;
  }
}

const Checkout = () => {
  const { cart, clearCart } = useCartContext();
  const { user } = useUser();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [razorpayScriptLoaded, setRazorpayScriptLoaded] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState<string | null>(null);

  // Initialize form
  const form = useForm<CheckoutFormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      paymentMethod: "razorpay"
    }
  });

  // Load Razorpay script
  useEffect(() => {
    if (!razorpayScriptLoaded) {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => {
        setRazorpayScriptLoaded(true);
        setIsLoading(false);
      };
      document.body.appendChild(script);
    } else {
      setIsLoading(false);
    }
    
    // Prefill form with user data if available
    if (user) {
      const fetchUserProfile = async () => {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();
            
          if (error) throw error;
          
          if (data) {
            form.setValue('email', user.email || '');
            form.setValue('firstName', data.first_name || '');
            form.setValue('lastName', data.last_name || '');
          }
        } catch (error) {
          console.error('Error fetching user profile:', error);
        }
      };
      
      fetchUserProfile();
    }
  }, [user, form, razorpayScriptLoaded]);

  // Calculate totals
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  
  const shippingEstimate = subtotal > 50 ? 0 : 5.99;
  const taxEstimate = subtotal * 0.08; // 8% tax rate
  const orderTotal = subtotal + shippingEstimate + taxEstimate;

  // Handle form submission
  const onSubmit = async (data: CheckoutFormData) => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    
    if (!user) {
      toast.error("Please login to complete your purchase");
      navigate("/auth");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Create order in database
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          first_name: data.firstName,
          last_name: data.lastName,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          zip_code: data.zipCode,
          payment_method: data.paymentMethod,
          order_total: orderTotal,
          status: 'pending'
        })
        .select()
        .single();
        
      if (orderError) throw orderError;
      
      setGeneratedOrderId(orderData.id);
      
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
      
      // Process payment based on payment method
      if (data.paymentMethod === 'razorpay') {
        await handleRazorpayPayment(orderData.id);
      } else {
        // For COD or other payment methods
        toast.success("Order placed successfully!");
        clearCart();
        navigate("/");
      }
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRazorpayPayment = async (orderId: string) => {
    if (!razorpayScriptLoaded) {
      toast.error("Payment system is loading. Please try again.");
      return;
    }
    
    try {
      // Create Razorpay order
      const response = await fetch('/api/create-razorpay-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: orderTotal,
          currency: 'INR',
          receipt: orderId
        }),
      });
      
      const razorpayData = await response.json();
      
      if (!response.ok) throw new Error(razorpayData.error || 'Failed to create payment');
      
      // Open Razorpay checkout
      const options = {
        key: razorpayData.key,
        amount: razorpayData.amount,
        currency: razorpayData.currency,
        name: 'Pickle Store',
        description: 'Payment for your order',
        order_id: razorpayData.id,
        handler: async function (response: any) {
          try {
            // Verify payment
            const verifyResponse = await fetch('/api/verify-razorpay-payment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                order_id: orderId
              }),
            });
            
            const verifyData = await verifyResponse.json();
            
            if (!verifyResponse.ok) throw new Error(verifyData.error || 'Payment verification failed');
            
            toast.success("Payment successful! Order placed.");
            clearCart();
            navigate("/");
          } catch (error) {
            console.error('Payment verification error:', error);
            toast.error("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: `${form.getValues('firstName')} ${form.getValues('lastName')}`,
          email: form.getValues('email'),
          contact: form.getValues('phone')
        },
        theme: {
          color: '#4B6F38'
        }
      };
      
      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Razorpay error:', error);
      toast.error("Payment initialization failed. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-pickle-500" />
        </main>
        <Footer />
      </div>
    );
  }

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
              <div className="lg:col-span-2">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-sm p-6">
                    <div className="mb-8">
                      <h2 className="font-display text-xl font-medium text-pickle-800 mb-4">
                        Contact Information
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name*</FormLabel>
                              <FormControl>
                                <Input {...field} required />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name*</FormLabel>
                              <FormControl>
                                <Input {...field} required />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email*</FormLabel>
                              <FormControl>
                                <Input type="email" {...field} required />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number*</FormLabel>
                              <FormControl>
                                <Input type="tel" {...field} required />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                    
                    <div className="mb-8">
                      <h2 className="font-display text-xl font-medium text-pickle-800 mb-4">
                        Shipping Address
                      </h2>
                      <div className="grid grid-cols-1 gap-4">
                        <FormField
                          control={form.control}
                          name="address"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Address*</FormLabel>
                              <FormControl>
                                <Input {...field} required />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <FormField
                            control={form.control}
                            name="city"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>City*</FormLabel>
                                <FormControl>
                                  <Input {...field} required />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="state"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>State*</FormLabel>
                                <FormControl>
                                  <Input {...field} required />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="zipCode"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>ZIP Code*</FormLabel>
                                <FormControl>
                                  <Input {...field} required />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-8">
                      <h2 className="font-display text-xl font-medium text-pickle-800 mb-4">
                        Payment Method
                      </h2>
                      <div className="space-y-3">
                        <label className="flex items-center p-3 border border-cream-300 rounded-md cursor-pointer">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="razorpay"
                            checked={form.watch('paymentMethod') === "razorpay"}
                            onChange={() => form.setValue('paymentMethod', 'razorpay')}
                            className="mr-2"
                          />
                          <span className="text-pickle-800">Razorpay (Credit/Debit Card, UPI, Netbanking)</span>
                        </label>
                        <label className="flex items-center p-3 border border-cream-300 rounded-md cursor-pointer">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="cod"
                            checked={form.watch('paymentMethod') === "cod"}
                            onChange={() => form.setValue('paymentMethod', 'cod')}
                            className="mr-2"
                          />
                          <span className="text-pickle-800">Cash on Delivery</span>
                        </label>
                      </div>
                    </div>
                    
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
                </Form>
              </div>
              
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
