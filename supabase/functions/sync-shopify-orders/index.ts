import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.78.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ShopifyLineItem {
  title: string;
  quantity: number;
}

interface ShopifyCustomer {
  email?: string;
}

interface ShopifyBillingAddress {
  email?: string;
}

interface ShopifyOrder {
  id: number;
  name: string;
  email?: string;
  contact_email?: string;
  customer?: ShopifyCustomer;
  billing_address?: ShopifyBillingAddress;
  line_items: ShopifyLineItem[];
  financial_status?: string;
  fulfillment_status?: string;
}

const SHOPIFY_ACCESS_TOKEN = Deno.env.get('SHOPIFY_ACCESS_TOKEN');
const SHOPIFY_STORE_DOMAIN = Deno.env.get('SHOPIFY_STORE_DOMAIN') || 'resellerclubcheckout.myshopify.com';
const SHOPIFY_API_VERSION = '2025-07';

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    if (!SHOPIFY_ACCESS_TOKEN) {
      throw new Error('SHOPIFY_ACCESS_TOKEN not configured');
    }

    console.log(`Fetching orders from Shopify store: ${SHOPIFY_STORE_DOMAIN}`);

    // Fetch all orders from Shopify - don't filter fields to get all data including emails
    const shopifyUrl = `https://${SHOPIFY_STORE_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/orders.json?status=any&limit=250`;
    
    const response = await fetch(shopifyUrl, {
      headers: {
        'X-Shopify-Access-Token': SHOPIFY_ACCESS_TOKEN,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Shopify API error: ${response.status} ${await response.text()}`);
    }

    const data = await response.json();
    const orders: ShopifyOrder[] = data.orders || [];

    console.log(`Found ${orders.length} orders to process`);

    // Map product titles to pack types
    const packTypeMapping: { [key: string]: string } = {
      'starter': 'starter',
      'all-in-one': 'all-in-one',
      'all in one': 'all-in-one',
      'vip': 'vip-diamond',
      'diamond': 'vip-diamond',
      'vip-diamond': 'vip-diamond',
    };

    let syncedCount = 0;
    let skippedCount = 0;
    const errors: string[] = [];

    // Process each order
    for (const order of orders) {
      // Try to get email from multiple possible fields
      const customerEmail = order.email || 
                           order.contact_email || 
                           order.customer?.email || 
                           order.billing_address?.email;
      
      if (!customerEmail) {
        console.log(`Skipping order ${order.name} - no email found in any field`);
        console.log(`Order data:`, JSON.stringify(order, null, 2));
        skippedCount++;
        continue;
      }

      // Determine pack type from line items
      let packType = 'starter'; // default
      
      for (const item of order.line_items) {
        const itemTitle = item.title.toLowerCase();
        for (const [key, value] of Object.entries(packTypeMapping)) {
          if (itemTitle.includes(key)) {
            // Use highest tier found
            const packHierarchy: { [key: string]: number } = {
              'starter': 1,
              'all-in-one': 2,
              'vip-diamond': 3,
            };
            if (packHierarchy[value] > packHierarchy[packType]) {
              packType = value;
            }
          }
        }
      }

      console.log(`Processing order ${order.name} - Email: ${customerEmail}, Pack: ${packType}`);

      // Check if buyer already exists
      const { data: existingBuyer } = await supabase
        .from('authorized_buyers')
        .select('id')
        .eq('email', customerEmail)
        .eq('order_id', order.id.toString())
        .single();

      if (existingBuyer) {
        console.log(`Buyer ${customerEmail} for order ${order.name} already exists`);
        skippedCount++;
        continue;
      }

      // Insert new authorized buyer
      const { error: insertError } = await supabase
        .from('authorized_buyers')
        .insert({
          email: customerEmail,
          pack_type: packType,
          order_id: order.id.toString(),
          order_name: order.name,
          product_title: order.line_items.map(item => item.title).join(', '),
        });

      if (insertError) {
        console.error(`Error inserting buyer ${customerEmail}:`, insertError);
        errors.push(`Order ${order.name}: ${insertError.message}`);
      } else {
        console.log(`Successfully added buyer ${customerEmail} with pack ${packType}`);
        syncedCount++;
      }
    }

    const result = {
      success: true,
      total_orders: orders.length,
      synced: syncedCount,
      skipped: skippedCount,
      errors: errors.length > 0 ? errors : undefined,
    };

    console.log('Sync completed:', result);

    return new Response(
      JSON.stringify(result),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Error syncing Shopify orders:', error);
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message,
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
