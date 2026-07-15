import { NextResponse } from "next/server";
import { BrevoConfigError, getBrevoConfig } from "@/lib/brevo-config";
import { sendBrevoEmail } from "@/lib/brevo-mail";

export async function POST(request: Request) {
  let config;
  try {
    config = getBrevoConfig();
  } catch (error) {
    const message =
      error instanceof BrevoConfigError
        ? error.message
        : "Brevo email configuration is missing on the server.";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  const { name, email, message, dateTime } = await request.json();
  const meetingDate = new Date(dateTime).toLocaleString();

  try {
    const adminResult = await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        replyTo: { email, name },
        to: [{ email: config.adminEmail, name: config.senderName }],
        subject: `New meeting scheduled – ${name}`,
        htmlContent: `
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong> ${message}</p>
          <p><strong>When:</strong> ${meetingDate}</p>
        `,
      },
      "ADMIN",
    );

    const userResult = await sendBrevoEmail(
      config,
      {
        sender: { name: config.senderName, email: config.senderEmail },
        to: [{ email, name }],
        subject: `Your meeting is scheduled - ${config.siteName}`,
        htmlContent: `
          <p>Hi ${name},</p>
          <p>Thank you for reaching out. Your meeting has been scheduled successfully.</p>
          <p><strong>Scheduled time:</strong> ${meetingDate}</p>
          <p><strong>Your message:</strong> ${message}</p>
          <p>I will get back to you shortly.</p>
          <p>Regards,<br/>${config.senderName}</p>
        `,
      },
      "USER",
    );

    return NextResponse.json({
      success: true,
      result: { admin: adminResult, user: userResult },
    });
  } catch (err) {
    console.error("[SEND-EMAIL] Error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to send email" },
      { status: 500 },
    );
  }
}
