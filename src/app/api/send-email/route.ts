import { NextRequest, NextResponse } from "next/server";
import { getUserConfirmationEmail, getOwnerNotificationEmail } from "@/utils/emailTemplates";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message, dateTime } = await req.json();

    if (!name || !email || !message || !dateTime) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Securely retrieve credentials on the server side
    const apiKey = process.env.BREVO_API_KEY || process.env.NEXT_PUBLIC_BREVO_API_KEY;
    const senderName = process.env.BREVO_SENDER_NAME || process.env.NEXT_PUBLIC_BREVO_SENDER_NAME || "Hassan Rashid";
    const senderEmail = process.env.BREVO_SENDER_EMAIL || process.env.NEXT_PUBLIC_BREVO_SENDER_EMAIL || "hassan@example.com";

    if (!apiKey || apiKey === "your_brevo_api_key") {
      return NextResponse.json(
        { error: "Brevo SMTP API key is not configured on the server." },
        { status: 500 }
      );
    }

    const parsedDate = new Date(dateTime);

    // Assemble unified dataset for template construction
    const emailData = {
      name,
      email,
      message,
      dateTime: parsedDate,
      senderName,
      senderEmail,
    };

    // Construct professional HTML templates using core templates
    const userEmailTemplate = getUserConfirmationEmail(emailData);
    const ownerEmailTemplate = getOwnerNotificationEmail(emailData);

    // 1. Send confirmation email to client visitor
    const userEmailPayload = {
      sender: {
        name: senderName,
        email: senderEmail,
      },
      to: [
        {
          email: email,
          name: name,
        },
      ],
      subject: userEmailTemplate.subject,
      htmlContent: userEmailTemplate.htmlContent,
    };

    // 2. Send notification email to owner (Hassan)
    const ownerEmailPayload = {
      sender: {
        name: "Portfolio System",
        email: senderEmail,
      },
      to: [
        {
          email: senderEmail,
          name: senderName,
        },
      ],
      subject: ownerEmailTemplate.subject,
      htmlContent: ownerEmailTemplate.htmlContent,
    };

    console.log(`[API/send-email] Dispatching confirmation to: ${email}`);
    console.log(`[API/send-email] Dispatching owner notification to: ${senderEmail}`);

    // Dispatch parallel server-side requests to Brevo SMTP endpoint
    const [userRes, ownerRes] = await Promise.all([
      fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userEmailPayload),
      }),
      fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(ownerEmailPayload),
      }),
    ]);

    const userResult = await userRes.json();
    const ownerResult = await ownerRes.json();

    if (!userRes.ok || !ownerRes.ok) {
      console.error("[API/send-email] Brevo dispatch failure:", { userResult, ownerResult });
      return NextResponse.json(
        { error: "Brevo SMTP dispatch failed.", userResult, ownerResult },
        { status: 502 }
      );
    }

    console.log("[API/send-email] Email channels successfully processed via Brevo API.");
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[API/send-email] Internal error processing route request:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
