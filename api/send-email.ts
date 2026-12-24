import type { VercelRequest, VercelResponse } from '@vercel/node';

// In-memory set to track recently submitted emails (helps against basic rapid re-submissions)
const submittedEmails = new Set<string>();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { to, subject, html, replyTo, botField } = req.body;

  // 1. Bot Protection (Honeypot Check)
  if (botField) {
    // Silently return success if a bot fills the hidden field
    return res.status(200).json({ message: 'Success' });
  }

  if (!to || !subject || !html) {
    return res.status(400).json({ message: 'Missing required fields: to, subject, html' });
  }

  // 2. Duplicate Check
  const emailToCheck = Array.isArray(to) ? to[0] : to;
  if (submittedEmails.has(emailToCheck)) {
    return res.status(429).json({ message: 'This email has already been used to submit a request recently.' });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  if (!RESEND_API_KEY) {
    return res.status(500).json({ message: 'Server misconfiguration: missing RESEND_API_KEY' });
  }

  const emailPayload: Record<string, any> = {
    from: process.env.FROM_EMAIL || "Gupta Computer Class <onboarding@resend.dev>",
    to: Array.isArray(to) ? to : [to],
    subject: subject,
    html: html,
  };

  // Set reply_to so admin can reply directly to the student
  if (replyTo) {
    emailPayload.reply_to = replyTo;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(emailPayload)
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    // Add to submitted emails to prevent duplicates
    submittedEmails.add(emailToCheck);

    return res.status(200).json(data);
  } catch (error: any) {
    return res.status(500).json({ message: error.message || 'Internal Server Error' });
  }
}
