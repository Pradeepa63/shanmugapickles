
import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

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
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, order_id } = await req.json();
    
    // Validate input
    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !order_id) {
      return new Response(
        JSON.stringify({ error: "Missing required payment verification parameters" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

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

    // Verify the payment
    const auth = btoa(`${key_id}:${key_secret}`);
    const verifyUrl = `https://api.razorpay.com/v1/payments/${razorpay_payment_id}`;
    
    const verifyResponse = await fetch(verifyUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      }
    });

    const paymentData = await verifyResponse.json();
    
    if (!verifyResponse.ok || paymentData.error) {
      console.error("Razorpay verification failed:", paymentData);
      return new Response(
        JSON.stringify({ error: "Payment verification failed" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // If payment is successful, update the order status in Supabase
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    
    if (!supabaseUrl || !supabaseKey) {
      console.error("Supabase credentials not found");
      return new Response(
        JSON.stringify({ success: true, message: "Payment verified but order update failed" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    
    const { error: updateError } = await supabase
      .from('orders')
      .update({ 
        status: 'paid',
        payment_id: razorpay_payment_id
      })
      .eq('id', order_id);

    if (updateError) {
      console.error("Error updating order status:", updateError);
      return new Response(
        JSON.stringify({ success: true, message: "Payment verified but order update failed" }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Payment verified and order updated" }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in payment verification:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
