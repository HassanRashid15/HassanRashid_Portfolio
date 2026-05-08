import { NextResponse } from "next/server";
import axios from "axios";
import projects from "@/data/projects.json";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  live?: string;
  github?: string;
  logo: string;
  resultScreenshots: string[];
  caseStudy?: Record<string, unknown>;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, projectId, projectTitle, message } = body;

    // Log the request data
    console.log("[request-preview]", body);

    // Brevo API configuration
    const BREVO_API_KEY = process.env.NEXT_PUBLIC_BREVO_API_KEY;
    const BREVO_SENDER_EMAIL = process.env.NEXT_PUBLIC_BREVO_SENDER_EMAIL;
    const BREVO_SENDER_NAME = process.env.NEXT_PUBLIC_BREVO_SENDER_NAME;

    if (!BREVO_API_KEY || !BREVO_SENDER_EMAIL || !BREVO_SENDER_NAME) {
      console.error("[request-preview] Missing Brevo configuration");
      return NextResponse.json({ ok: false, error: "Email service not configured" }, { status: 500 });
    }

    // Find project data to get image
    const project = projects.find((p: Project) => p.id === projectId);
    const projectImage = project?.image || "";

    // Prepare email data
    const emailData = {
      sender: {
        email: BREVO_SENDER_EMAIL,
        name: BREVO_SENDER_NAME,
      },
      to: [
        {
          email: BREVO_SENDER_EMAIL, // Send to yourself
          name: BREVO_SENDER_NAME,
        },
      ],
      subject: `New Live Preview Request: ${projectTitle}`,
      htmlContent: `
        <div style="font-family: 'Product Sans'; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">New Live Preview Request</h2>
          
          ${projectImage ? `
            <div style="text-align: center; margin: 20px 0;">
              <img src="${projectImage}" alt="${projectTitle}" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
            </div>
          ` : ''}
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #007bff; margin-top: 0;">Project Details</h3>
            <p><strong>Project:</strong> ${projectTitle} (${projectId})</p>
            <p><strong>Live Demo:</strong> ${project?.live || 'Not available'}</p>
          </div>
          
          <div style="background-color: #e9ecef; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #28a745; margin-top: 0;">Contact Information</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
          </div>
          
          ${message ? `
            <div style="background-color: #fff3cd; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #856404; margin-top: 0;">Additional Message</h3>
              <p>${message}</p>
            </div>
          ` : ''}
          
          <div style="text-align: center; margin: 30px 0; padding: 20px; background-color: #007bff; border-radius: 8px;">
            <p style="color: white; margin: 0; font-size: 16px;"><strong>Please respond to this request with a private preview link.</strong></p>
          </div>
        </div>
      `,
    };

    // Send email via Brevo API
    const response = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      emailData,
      {
        headers: {
          "api-key": BREVO_API_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("[request-preview] Email sent successfully:", response.data);

    return NextResponse.json({ ok: true, message: "Request sent successfully" });
  } catch (error) {
    console.error("[request-preview] error", error);
    if (axios.isAxiosError(error)) {
      console.error("[request-preview] Brevo API error:", error.response?.data);
    }
    return NextResponse.json({ ok: false, error: "Failed to send request" }, { status: 500 });
  }
}

