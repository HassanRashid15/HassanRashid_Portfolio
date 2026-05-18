import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { projectId, projectTitle, name, email, phone, message } = await req.json();

    if (!projectId || !projectTitle || !name || !email) {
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

    // Construct the notification HTML for the portfolio owner
    const emailSubject = `🔑 Project Preview Request: ${projectTitle} by ${name}`;
    const emailHtml = `
      <div style="font-family: 'Product Sans', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333; line-height: 1.6;">
        <h2 style="color: #6d28d9; margin-bottom: 20px; font-weight: bold; border-bottom: 2px solid #6d28d9; padding-bottom: 8px;">🔑 Private Preview Request</h2>
        <p>A visitor has requested credentials to access a locked project preview. Here are their details:</p>
        
        <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e5e7eb;">
          <h3 style="margin-top: 0; color: #111827; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px; font-size: 16px;">Request Context</h3>
          <p style="margin: 6px 0;"><strong>Project:</strong> ${projectTitle} (ID: ${projectId})</p>
          <p style="margin: 6px 0;"><strong>Name:</strong> ${name}</p>
          <p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #6d28d9; text-decoration: none;">${email}</a></p>
          <p style="margin: 6px 0;"><strong>Phone:</strong> ${phone || "Not provided"}</p>
          <p style="margin: 6px 0;"><strong>Message/Notes:</strong> "${message || "No contextual message provided."}"</p>
        </div>
        
        <p>You can reply directly to the client by clicking here: <a href="mailto:${email}" style="color: #ffffff; background-color: #6d28d9; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Email Client</a></p>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        <p style="font-size: 11px; color: #9ca3af; text-align: center; margin: 0;">Automated message from your portfolio dashboard.</p>
      </div>
    `;

    const emailPayload = {
      sender: {
        name: "Portfolio Security System",
        email: senderEmail,
      },
      to: [
        {
          email: senderEmail,
          name: senderName,
        },
      ],
      subject: emailSubject,
      htmlContent: emailHtml,
    };

    console.log(`[API/request-preview] Dispatching preview request notification for project: ${projectTitle}`);

    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    const result = await res.json();

    if (!res.ok) {
      console.error("[API/request-preview] Brevo alert failure:", result);
      return NextResponse.json(
        { error: "Brevo SMTP dispatch failed.", result },
        { status: 502 }
      );
    }

    console.log("[API/request-preview] Preview request email sent successfully.");
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[API/request-preview] Internal error processing request:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
