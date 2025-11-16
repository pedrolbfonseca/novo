import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ResetCodeRequest {
  email: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email }: ResetCodeRequest = await req.json();

    // Validate email
    if (!email || !email.includes("@")) {
      return new Response(
        JSON.stringify({ error: "Invalid email address" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Create Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Check if user exists with this email
    const { data: userData, error: userError } = await supabase.auth.admin.listUsers();
    
    if (userError) {
      console.error("Error checking user:", userError);
      return new Response(
        JSON.stringify({ error: "Error checking user" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const userExists = userData.users.some(u => u.email === email.toLowerCase());
    
    if (!userExists) {
      // Return success even if user doesn't exist (security best practice)
      return new Response(
        JSON.stringify({ success: true, message: "If the email exists, a code was sent" }),
        {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store code in database (expires in 10 minutes)
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 10);

    const { error: insertError } = await supabase
      .from("password_reset_codes")
      .insert({
        email: email.toLowerCase(),
        code,
        expires_at: expiresAt.toISOString(),
      });

    if (insertError) {
      console.error("Error storing reset code:", insertError);
      return new Response(
        JSON.stringify({ error: "Error generating reset code" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Send email with code
    const emailResponse = await resend.emails.send({
      from: "The Reseller Club <onboarding@resend.dev>",
      to: [email],
      subject: "Your Password Reset Code - The Reseller Club",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #DC2626; margin: 0;">🔐 Password Reset</h1>
          </div>
          
          <p style="font-size: 16px; color: #1F2937;">Hi there,</p>
          <p style="font-size: 16px; color: #1F2937;">You requested to reset your password for <strong>The Reseller Club VIP Area</strong>.</p>
          
          <div style="background: linear-gradient(135deg, #FEE2E2 0%, #FEF3C7 100%); padding: 30px; border-radius: 12px; text-align: center; margin: 30px 0; border: 2px solid #DC2626;">
            <p style="color: #6B7280; font-size: 14px; margin: 0 0 10px 0; text-transform: uppercase; letter-spacing: 2px;">Your Reset Code</p>
            <h2 style="color: #DC2626; font-size: 42px; letter-spacing: 12px; margin: 0; font-weight: bold;">${code}</h2>
          </div>
          
          <div style="background-color: #FEF3C7; padding: 15px; border-radius: 8px; border-left: 4px solid #F59E0B; margin: 20px 0;">
            <p style="margin: 0; color: #92400E; font-size: 14px;">
              ⏰ <strong>This code expires in 10 minutes</strong>
            </p>
          </div>
          
          <p style="font-size: 16px; color: #1F2937;">Enter this code in the password reset page to continue.</p>
          
          <p style="font-size: 14px; color: #6B7280; margin-top: 30px;">
            If you didn't request this code, please ignore this email and your password will remain unchanged.
          </p>
          
          <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #E5E7EB;">
            <p style="color: #6B7280; font-size: 14px; margin: 0;">
              Best regards,<br>
              <strong style="color: #DC2626;">The Reseller Club Team</strong>
            </p>
          </div>
        </div>
      `,
    });

    console.log("Reset code email sent:", emailResponse);

    return new Response(
      JSON.stringify({ success: true, message: "Reset code sent to your email" }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-reset-code function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
