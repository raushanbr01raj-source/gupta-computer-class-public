export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message?: string;
  course?: string;
}

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "admin@example.com";
const CONTACT_PHONE = import.meta.env.VITE_CONTACT_PHONE || "+91-XXXXXXXXXX";

const sendEmail = async (to: string, subject: string, html: string, replyTo?: string) => {
  // Call the proxy endpoint to avoid CORS issues and secure the API Key
  const response = await fetch("/api/send-email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      to,
      subject,
      html,
      ...(replyTo ? { replyTo } : {})
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error("Email API Error:", errorData);
    throw new Error(errorData.message || "Failed to send email");
  }

  return await response.json();
};

export const notifyAdmin = async (data: ContactFormData) => {
  const subject = `New Inquiry from ${data.name}`;

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background: #991b1b; padding: 20px 24px;">
        <h2 style="color: #fff; margin: 0; font-size: 20px;">📋 New Admission Inquiry</h2>
        <p style="color: #fecaca; margin: 4px 0 0; font-size: 13px;">Gupta Computer Class — Admin Notification</p>
      </div>
      <div style="padding: 24px; background: #fff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: bold; color: #6b7280; width: 130px;">Name</td><td style="padding: 8px 0; color: #111;">${data.name}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Email</td><td style="padding: 8px 0;"><a href="mailto:${data.email}" style="color: #991b1b;">${data.email}</a></td></tr>
          ${data.phone ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Phone</td><td style="padding: 8px 0; color: #111;">${data.phone}</td></tr>` : ''}
          ${data.course ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Course</td><td style="padding: 8px 0; color: #111;">${data.course}</td></tr>` : ''}
          ${data.subject ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Subject</td><td style="padding: 8px 0; color: #111;">${data.subject}</td></tr>` : ''}
          ${data.message ? `<tr><td style="padding: 8px 0; font-weight: bold; color: #6b7280;">Message</td><td style="padding: 8px 0; color: #111;">${data.message}</td></tr>` : ''}
        </table>
      </div>
      <div style="padding: 16px 24px; background: #f9fafb; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af; text-align: center;">
        Reply to this email to contact the student directly at ${data.email}
      </div>
    </div>
  `;

  // reply_to is set to the student's email so admin can respond directly
  return sendEmail(ADMIN_EMAIL, subject, html, data.email);
};

export const notifyUser = async (data: ContactFormData) => {
  const subject = `Enrollment Confirmation - Gupta Computer Class`;

  const confirmationHtml = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
        <div style="background: #991b1b; padding: 20px 24px;">
          <h2 style="color: #fff; margin: 0; font-size: 20px;">Gupta Computer Class</h2>
          <p style="color: #fecaca; margin: 4px 0 0; font-size: 13px;">Enrollment Confirmation</p>
        </div>
        <div style="padding: 24px; background: #fff;">
          <p style="font-size: 15px; color: #111;">Dear <strong>${data.name}</strong>,</p>
          <p style="font-size: 14px; color: #374151; line-height: 1.7;">
            Our team will connect with you very soon. Thank you for applying to Gupta Computer Class.
          </p>
          ${data.course ? `
          <div style="background: #fef2f2; border-left: 4px solid #991b1b; border-radius: 6px; padding: 12px 16px; margin: 16px 0;">
            <p style="margin: 0; font-size: 13px; color: #6b7280;">Course of Interest</p>
            <p style="margin: 4px 0 0; font-size: 16px; font-weight: bold; color: #991b1b;">${data.course}</p>
          </div>` : ''}
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <p style="font-size: 13px; color: #6b7280; margin: 0;">Best Regards,</p>
          <p style="font-size: 14px; font-weight: bold; color: #111; margin: 4px 0 0;">Gupta Computer Class Team</p>
          <p style="font-size: 12px; color: #9ca3af; margin: 4px 0 0;">📞 ${CONTACT_PHONE} | ✉ ${ADMIN_EMAIL}</p>
        </div>
        <div style="padding: 12px 24px; background: #f9fafb; border-top: 1px solid #e5e7eb; font-size: 11px; color: #9ca3af; text-align: center;">
          This is an automated message from Gupta Computer Class. Please do not reply to this email directly.
        </div>
      </div>
    </div>
  `;

  // Send confirmation email directly to the student
  return sendEmail(data.email, subject, confirmationHtml);
};
