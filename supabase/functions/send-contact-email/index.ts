import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  name: string;
  email: string;
  message: string;
}

const sendEmail = async (emailData: {
  from: string;
  to: string[];
  subject: string;
  html: string;
  reply_to?: string;
}) => {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify(emailData),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to send email: ${error}`);
  }

  return response.json();
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, message }: ContactEmailRequest = await req.json();

    // Send notification email to Waleeja
    const notificationEmail = await sendEmail({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ["adeelwaleeja313@gmail.com"],
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #9b87f5, #d946ef); padding: 30px; border-radius: 16px 16px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">New Contact Form Submission</h1>
          </div>
          <div style="background: #f8f8fc; padding: 30px; border-radius: 0 0 16px 16px;">
            <p style="color: #666; margin-bottom: 20px;"><strong>From:</strong> ${name} (${email})</p>
            <div style="background: white; padding: 20px; border-radius: 12px; border-left: 4px solid #9b87f5;">
              <h3 style="color: #333; margin-top: 0;">Message:</h3>
              <p style="color: #555; line-height: 1.6;">${message}</p>
            </div>
            <p style="color: #888; margin-top: 20px; font-size: 14px;">Reply directly to this email to respond to ${name}.</p>
          </div>
        </div>
      `,
      reply_to: email,
    });

    // Send confirmation email to the sender
    const confirmationEmail = await sendEmail({
      from: "Waleeja Adeel <onboarding@resend.dev>",
      to: [email],
      subject: "Thank you for reaching out!",
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #9b87f5, #d946ef); padding: 30px; border-radius: 16px 16px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Thank You, ${name}!</h1>
          </div>
          <div style="background: #f8f8fc; padding: 30px; border-radius: 0 0 16px 16px;">
            <p style="color: #555; font-size: 16px; line-height: 1.6;">
              I've received your message and will get back to you as soon as possible.
            </p>
            <p style="color: #555; font-size: 16px; line-height: 1.6;">
              In the meantime, feel free to check out my portfolio!
            </p>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
              <p style="color: #888; margin: 0;">Best regards,</p>
              <p style="color: #333; font-weight: 600; margin: 5px 0;">Waleeja Adeel</p>
              <p style="color: #9b87f5; margin: 0;">UI/UX Designer</p>
            </div>
          </div>
        </div>
      `,
    });

    console.log("Emails sent successfully:", { notificationEmail, confirmationEmail });

    return new Response(
      JSON.stringify({ success: true, message: "Emails sent successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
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
