import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.78.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-shopify-topic, x-shopify-hmac-sha256, x-shopify-shop-domain',
};

interface ShopifyOrder {
  id: number;
  email: string;
  line_items: Array<{
    title: string;
    variant_title: string;
    price: string;
    quantity: number;
  }>;
  order_number: number;
  name: string;
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Validate content length to prevent resource exhaustion
    const contentLength = req.headers.get('content-length');
    if (contentLength && parseInt(contentLength) > 1000000) { // 1MB limit
      console.error('Request body too large:', contentLength);
      return new Response(
        JSON.stringify({ error: 'Request body too large' }),
        { status: 413, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const webhookSecret = Deno.env.get('SHOPIFY_WEBHOOK_SECRET');
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    // Read the raw body for signature verification
    const rawBody = await req.text();
    
    // Handle empty body (test webhooks)
    if (!rawBody || rawBody.trim() === '') {
      console.log('Received empty webhook body (likely a test webhook)');
      return new Response(
        JSON.stringify({ success: true, message: 'Test webhook received' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }

    // Verify webhook signature - MANDATORY for security
    if (!webhookSecret) {
      console.error('SHOPIFY_WEBHOOK_SECRET not configured');
      return new Response(
        JSON.stringify({ error: 'Webhook secret not configured' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
      );
    }

    const hmacHeader = req.headers.get('x-shopify-hmac-sha256');
    
    if (!hmacHeader) {
      console.error('Missing HMAC signature header');
      return new Response(
        JSON.stringify({ error: 'Missing signature' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 401 }
      );
    }

    // Verify HMAC signature
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(webhookSecret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    
    const signature = await crypto.subtle.sign(
      'HMAC',
      key,
      encoder.encode(rawBody)
    );
    
    const expectedHmac = btoa(String.fromCharCode(...new Uint8Array(signature)));
    
    if (hmacHeader !== expectedHmac) {
      console.error('Invalid webhook signature');
      return new Response(
        JSON.stringify({ error: 'Invalid signature' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 401 }
      );
    }
    
    console.log('Webhook signature verified successfully');

    // Parse webhook data from Shopify
    const order: ShopifyOrder = JSON.parse(rawBody);
    
    console.log('Received Shopify order webhook:', {
      orderId: order.id,
      orderName: order.name,
      email: order.email,
    });

    // Map product titles to pack types
    const productPackMapping: Record<string, string> = {
      'All Suppliers Bundle - MOST POPULAR': 'all-in-one',
      'all-suppliers-bundle-guide-masterclass': 'all-in-one', // handle
      'Focused Bundle - STARTER': 'starter',
      'focused-bundle-starter': 'starter', // handle
      'Premium Coach - VIP': 'vip-diamond',
      'premium-coach-vip': 'vip-diamond', // handle
    };

    // Process each line item to determine pack type
    const lineItems = order.line_items || [];
    if (lineItems.length === 0) {
      console.log('Order has no line items');
      return new Response(
        JSON.stringify({ success: true, message: 'Order has no products' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }

    // Get the highest tier pack from all line items
    let packType = 'starter'; // default
    const packHierarchy = { 'starter': 1, 'all-in-one': 2, 'vip-diamond': 3 };

    for (const item of lineItems) {
      const itemTitle = item.title.toLowerCase();
      let itemPack = 'starter';

      // Check mapping by title or handle
      for (const [key, value] of Object.entries(productPackMapping)) {
        if (itemTitle.includes(key.toLowerCase()) || key.toLowerCase().includes(itemTitle)) {
          itemPack = value;
          break;
        }
      }

      // Keep highest tier pack
      if (packHierarchy[itemPack as keyof typeof packHierarchy] > packHierarchy[packType as keyof typeof packHierarchy]) {
        packType = itemPack;
      }
    }

    console.log('Determined pack type:', packType, 'for order:', order.name);

    // Get first product title for record
    const productTitle = lineItems[0]?.title || 'Unknown Product';

    // Check if this email + order combination already exists
    const { data: existingBuyer } = await supabase
      .from('authorized_buyers')
      .select('id')
      .eq('email', order.email.toLowerCase())
      .eq('order_id', order.id.toString())
      .single();

    if (existingBuyer) {
      console.log('Buyer already authorized for this order');
      return new Response(
        JSON.stringify({ success: true, message: 'Buyer already authorized' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
      );
    }

    // Insert authorized buyer into database
    const { error: insertError } = await supabase
      .from('authorized_buyers')
      .insert({
        email: order.email.toLowerCase(),
        pack_type: packType,
        order_id: order.id.toString(),
        order_name: order.name,
        product_title: productTitle,
      });

    if (insertError) {
      console.error('Error inserting authorized buyer:', insertError);
      return new Response(
        JSON.stringify({ error: 'Failed to authorize buyer', details: insertError.message }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
      );
    }

    console.log('Successfully authorized buyer:', order.email, 'with pack:', packType);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Buyer authorized successfully',
        email: order.email,
        pack_type: packType 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );

  } catch (error) {
    console.error('Error processing webhook:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error occurred' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
