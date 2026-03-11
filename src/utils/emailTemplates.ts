import { format } from 'date-fns';

interface EmailData {
  name: string;
  email: string;
  message: string;
  dateTime: Date;
  senderName: string;
  senderEmail: string;
}

export const getUserConfirmationEmail = (data: EmailData) => ({
  subject: `Meeting Scheduled - ${format(data.dateTime, "EEEE, MMMM d, yyyy")} at ${format(data.dateTime, "h:mm a")}`,
  htmlContent: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <img src="https://your-domain.com/src/Assets/weblogo.png" alt="${data.senderName} Logo" style="max-width: 120px; height: auto;" />
      </div>
      
      <h2 style="color: #333; margin-bottom: 20px;">Meeting Scheduled Successfully</h2>
      
      <p>Hello ${data.name},</p>
      
      <p>Thank you for scheduling a meeting! I'm excited to discuss your project and explore how we can work together.</p>
      
      <div style="background: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <h3 style="margin-top: 0; color: #333;">Meeting Details:</h3>
        <p><strong>Date:</strong> ${format(data.dateTime, "EEEE, MMMM d, yyyy")}</p>
        <p><strong>Time:</strong> ${format(data.dateTime, "h:mm a")}</p>
        <p><strong>Your Message:</strong> "${data.message}"</p>
      </div>
      
      <p>I'll send you a calendar invite shortly. If you need to reschedule or have any questions, feel free to reply to this email.</p>
      
      <p>Best regards,<br>${data.senderName}</p>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
      <p style="font-size: 12px; color: #666;">This email was sent from your portfolio contact form</p>
    </div>
  `
});

export const getOwnerNotificationEmail = (data: EmailData) => ({
  subject: `New Meeting Scheduled: ${data.name} - ${format(data.dateTime, "MMM d, h:mm a")}`,
  htmlContent: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <img src="https://your-domain.com/src/Assets/weblogo.png" alt="Portfolio Logo" style="max-width: 120px; height: auto;" />
      </div>
      
      <h2 style="color: #333; margin-bottom: 20px;">🎉 New Meeting Scheduled!</h2>
      
      <p>You have a new consultation request. Here are the details:</p>
      
      <div style="background: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <h3 style="margin-top: 0; color: #333;">Client Information:</h3>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Date:</strong> ${format(data.dateTime, "EEEE, MMMM d, yyyy")}</p>
        <p><strong>Time:</strong> ${format(data.dateTime, "h:mm a")}</p>
        <p><strong>Message:</strong> "${data.message}"</p>
      </div>
      
      <p><a href="mailto:${data.email}" style="color: #0066cc;">📧 Reply to Client</a></p>
      
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">
      <p style="font-size: 12px; color: #666;">Automated notification from your portfolio</p>
    </div>
  `
});
