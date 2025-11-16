import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CreateAccountsRequest {
  count: number;
  packType: 'starter' | 'all-in-one' | 'vip-diamond';
  startIndex?: number;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { count, packType, startIndex = 1 } = body;

    // Input validation to prevent resource exhaustion
    if (!count || typeof count !== 'number' || count < 1 || count > 1000) {
      console.error('Invalid count:', count);
      return new Response(
        JSON.stringify({ error: 'Count must be a number between 1 and 1000' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (!packType || typeof packType !== 'string' || packType.length > 50) {
      console.error('Invalid pack type:', packType);
      return new Response(
        JSON.stringify({ error: 'Invalid pack type' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (startIndex !== undefined && (typeof startIndex !== 'number' || startIndex < 0)) {
      console.error('Invalid start index:', startIndex);
      return new Response(
        JSON.stringify({ error: 'Start index must be a non-negative number' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Creating ${count} accounts for pack type: ${packType}, starting from index ${startIndex}`);

    // Create Supabase admin client
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );

    const createdAccounts = [];
    const errors = [];

    // Create email records only - users will set their own passwords during signup
    for (let i = startIndex; i < startIndex + count; i++) {
      const email = `vipaccess${String(i).padStart(3, '0')}@replicaluxe.com`;

      try {
        // Store email in pre_created_accounts table
        // Users will create their own password during account setup
        const { error: dbError } = await supabaseAdmin
          .from('pre_created_accounts')
          .insert({
            email: email,
            pack_type: packType,
            used: false
          });

        if (dbError) {
          console.error(`Error storing account ${email} in database:`, dbError);
          errors.push({ email, error: dbError.message });
          continue;
        }

        createdAccounts.push({ email });
        console.log(`Successfully created pre-registered email ${i}/${startIndex + count - 1}: ${email}`);

      } catch (error: any) {
        console.error(`Unexpected error creating account ${email}:`, error);
        errors.push({ email, error: error.message });
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        created: createdAccounts.length,
        total: count,
        accounts: createdAccounts,
        errors: errors.length > 0 ? errors : undefined
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error: any) {
    console.error('Error in create-pre-accounts function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
