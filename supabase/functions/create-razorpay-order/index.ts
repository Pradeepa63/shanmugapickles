
import { serve } from "https://deno.land/std@0.177.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { amount, currency = "INR", receipt } = await req.json();
    
    // Validate input
    if (!amount || amount <= 0) {
      return new Response(
        JSON.stringify({ error: "Invalid amount" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Razorpay API endpoint for creating orders
    const razorpayEndpoint = "https://api.razorpay.com/v1/orders";
    
    // Get Razorpay API keys from environment variables
    const key_id = Deno.env.get("RAZORPAY_KEY_ID");
    const key_secret = Deno.env.get("RAZORPAY_KEY_SECRET");
    
    if (!key_id || !key_secret) {
      console.error("Razorpay API keys not found in environment variables");
      return new Response(
        JSON.stringify({ error: "Payment service configuration error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create authorization header
    const auth = btoa(`${key_id}:${key_secret}`);
    
    // Create Razorpay order
    const response = await fetch(razorpayEndpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: amount * 100, // Razorpay expects amount in paise (1 INR = 100 paise)
        currency,
        receipt,
        payment_capture: 1
      })
    });

    const result = await response.json();
    
    if (!response.ok) {
      console.error("Razorpay API error:", result);
      return new Response(
        JSON.stringify({ error: "Failed to create payment order" }),
        { status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ 
        id: result.id,
        amount: result.amount,
        currency: result.currency,
        key: key_id
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in Razorpay order creation:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
